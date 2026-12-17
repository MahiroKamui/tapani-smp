import { NextResponse } from "next/server"
import { appendChatEntries, getRecentChat, parseLogLine } from "@/lib/chat"

const MAX_LINES = 100
const MAX_LINE_LENGTH = 2000

export async function GET() {
    return NextResponse.json(await getRecentChat())
}

export async function POST(request: Request) {
    const token = process.env.MINECRAFT_CHAT_TOKEN
    if (!token) {
        return NextResponse.json(
            { error: "MINECRAFT_CHAT_TOKEN is not configured." },
            { status: 503 }
        )
    }

    const authorization = request.headers.get("authorization") ?? ""
    if (authorization !== `Bearer ${token}`) {
        return NextResponse.json({ error: "Invalid token." }, { status: 401 })
    }

    let body: { line?: unknown; lines?: unknown }
    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 })
    }

    const rawLines = [
        ...(typeof body.line === "string" ? [body.line] : []),
        ...(Array.isArray(body.lines) ? body.lines.filter((line): line is string => typeof line === "string") : []),
    ]
        .slice(0, MAX_LINES)
        .map((line) => line.slice(0, MAX_LINE_LENGTH))

    const entries = rawLines
        .map(parseLogLine)
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null)

    const accepted = await appendChatEntries(entries)
    return NextResponse.json({ accepted, received: rawLines.length })
}
