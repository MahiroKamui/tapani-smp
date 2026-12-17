import { promises as fs } from "node:fs"
import path from "node:path"

export type ChatKind = "chat" | "join" | "leave" | "system"

export type ChatEntry = {
    id: string
    time: string
    author: string | null
    message: string
    kind: ChatKind
}

export type ChatFeedData = {
    messages: ChatEntry[]
    demo: boolean
}

const CHAT_FILE = path.join(process.cwd(), "data", "minecraft-chat.json")
const MAX_STORED = 200
const DEFAULT_LIMIT = 60

const DEMO_CHAT: ChatEntry[] = [
    { id: "demo-1", time: "12:02", author: null, message: "Ronya joined the game", kind: "join" },
    { id: "demo-2", time: "12:03", author: "Ronya", message: "anyone up for building a castle?", kind: "chat" },
    { id: "demo-3", time: "12:04", author: "Boowe", message: "omw, grabbing oak logs first", kind: "chat" },
    { id: "demo-4", time: "12:06", author: "DragonRider", message: "left the game", kind: "leave" },
    { id: "demo-5", time: "12:07", author: "Fighter", message: "found a village at -320, 64", kind: "chat" },
    { id: "demo-6", time: "12:09", author: null, message: "Server restart in 10 minutes", kind: "system" },
    { id: "demo-7", time: "12:10", author: "Boowe", message: "brb, dropping stuff in the base chest", kind: "chat" },
]

async function readStored(): Promise<ChatEntry[]> {
    try {
        const raw = await fs.readFile(CHAT_FILE, "utf8")
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}

export async function getRecentChat(limit = DEFAULT_LIMIT): Promise<ChatFeedData> {
    const stored = await readStored()
    if (stored.length === 0) {
        return { messages: DEMO_CHAT, demo: true }
    }
    return { messages: stored.slice(-limit), demo: false }
}

// serialize writes so two requests can't overwrite each other's messages
let writeQueue: Promise<unknown> = Promise.resolve()

export function appendChatEntries(entries: Omit<ChatEntry, "id">[]): Promise<number> {
    const task = writeQueue.then(async () => {
        if (entries.length === 0) return 0

        const stored = await readStored()
        const stamp = Date.now()
        const added = entries.map((entry, index) => ({
            ...entry,
            id: `${stamp}-${index}-${Math.random().toString(36).slice(2, 8)}`,
        }))

        const next = [...stored, ...added].slice(-MAX_STORED)
        await fs.mkdir(path.dirname(CHAT_FILE), { recursive: true })
        await fs.writeFile(CHAT_FILE, JSON.stringify(next, null, 2))
        return added.length
    })

    writeQueue = task.catch(() => {})
    return task
}

function currentTime() {
    return new Date().toTimeString().slice(0, 5)
}

/**
 * Turns a raw minecraft server log line into a chat entry.
 * Handles vanilla/paper lines such as:
 *   [12:03:44] [Server thread/INFO]: <Ronya> hello
 *   [16Dec2026 12:03:44.123] [Server thread/INFO]: [Not Secure] <Ronya> hello
 *   [12:03:44] [Server thread/INFO]: Ronya joined the game
 */
export function parseLogLine(raw: string): Omit<ChatEntry, "id"> | null {
    let rest = raw.trim()
    if (!rest) return null

    let time = ""
    const timestamp = rest.match(/^\[([^\]]+)\]\s*/)
    if (timestamp) {
        rest = rest.slice(timestamp[0].length)
        time = timestamp[1].match(/\d{1,2}:\d{2}/)?.[0] ?? ""
    }

    // drop the logger tag, e.g. "[Server thread/INFO]: "
    rest = rest.replace(/^\[[^\]]+\]:\s*/, "")
    // newer versions prefix unsigned chat with this
    rest = rest.replace(/^\[Not Secure\]\s*/, "")

    const chat = rest.match(/^<([^>]+)>\s?(.*)$/)
    if (chat) {
        return { time: time || currentTime(), author: chat[1], message: chat[2], kind: "chat" }
    }

    const join = rest.match(/^(\w{3,16}) joined the game$/)
    if (join) {
        return { time: time || currentTime(), author: null, message: `${join[1]} joined the game`, kind: "join" }
    }

    const leave = rest.match(/^(\w{3,16}) left the game$/)
    if (leave) {
        return { time: time || currentTime(), author: null, message: `${leave[1]} left the game`, kind: "leave" }
    }

    return null
}
