#!/usr/bin/env node
/**
 * Tails the minecraft server log and forwards new lines to the TapaniSMP dashboard.
 *
 * Run it on the machine that hosts the server (or anywhere with access to the log):
 *
 *   LOG_PATH=/path/to/logs/latest.log \
 *   CHAT_ENDPOINT=http://localhost:3000/api/minecraft/chat \
 *   CHAT_TOKEN=the-same-value-as-MINECRAFT_CHAT_TOKEN \
 *   node scripts/minecraft-chat-bridge.mjs
 *
 * It starts at the end of the file, so old lines are not replayed.
 * The dashboard parses the lines and keeps only chat, joins and leaves.
 */

import { open } from "node:fs/promises"

const logPath = process.env.LOG_PATH ?? "logs/latest.log"
const endpoint = process.env.CHAT_ENDPOINT
const token = process.env.CHAT_TOKEN

if (!endpoint || !token) {
    console.error("Set CHAT_ENDPOINT and CHAT_TOKEN (see .env.example).")
    process.exit(1)
}

const BATCH_SIZE = 100

let offset = 0
let buffer = ""

async function currentSize() {
    try {
        const file = await open(logPath, "r")
        try {
            return (await file.stat()).size
        } finally {
            await file.close()
        }
    } catch {
        return null
    }
}

async function send(lines) {
    if (lines.length === 0) return

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ lines }),
        })

        if (!response.ok) {
            console.error(`dashboard answered ${response.status}, dropping ${lines.length} line(s)`)
        }
    } catch (error) {
        console.error(`could not reach the dashboard: ${error.message}`)
    }
}

async function readNewLines() {
    let file
    try {
        file = await open(logPath, "r")
    } catch {
        return
    }

    try {
        const { size } = await file.stat()

        // the log was rotated or truncated, start over
        if (size < offset) {
            offset = 0
            buffer = ""
        }
        if (size === offset) return

        const chunk = Buffer.alloc(size - offset)
        await file.read(chunk, 0, chunk.length, offset)
        offset = size

        buffer += chunk.toString("utf8")
        const lines = buffer.split(/\r?\n/)
        buffer = lines.pop() ?? ""

        const cleaned = lines.map((line) => line.trim()).filter(Boolean)
        for (let i = 0; i < cleaned.length; i += BATCH_SIZE) {
            await send(cleaned.slice(i, i + BATCH_SIZE))
        }
    } finally {
        await file.close()
    }
}

offset = (await currentSize()) ?? 0
console.log(`watching ${logPath} -> ${endpoint}`)
setInterval(readNewLines, 1000)
