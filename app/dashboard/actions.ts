"use server"

import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { isDashboardAdmin } from "@/lib/admin"
import { isRconConfigured, runCommand } from "@/lib/rcon"

export type SayResult =
    | { ok: true; response: string }
    | { ok: false; error: string }

const MAX_LENGTH = 200

export async function runSayCommand(message: string): Promise<SayResult> {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) {
        return { ok: false, error: "You need to be logged in." }
    }

    if (!isDashboardAdmin(session.user)) {
        return { ok: false, error: "Your account is not allowed to run commands." }
    }

    if (!isRconConfigured()) {
        return { ok: false, error: "RCON is not configured on the server." }
    }

    // strip line breaks so the message can't smuggle in a second command
    const clean = message.replace(/[\r\n]+/g, " ").trim()
    if (!clean) {
        return { ok: false, error: "Write a message first." }
    }
    if (clean.length > MAX_LENGTH) {
        return { ok: false, error: `Keep the message under ${MAX_LENGTH} characters.` }
    }

    try {
        const response = await runCommand(`say ${clean}`)
        return { ok: true, response: response || "Command sent." }
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : "Command failed." }
    }
}
