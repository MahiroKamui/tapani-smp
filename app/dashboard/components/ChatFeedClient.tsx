"use client"

import { useEffect, useState } from "react"
import { MessageSquare } from "lucide-react"
import type { ChatEntry, ChatFeedData } from "@/lib/chat"

function ChatLine({ message }: { message: ChatEntry }) {
    if (message.kind === "chat") {
        return (
            <p className="break-words">
                <span className="text-zinc-500">[{message.time}]</span>{" "}
                <span className="text-green-400">&lt;{message.author}&gt;</span>{" "}
                <span className="text-zinc-200">{message.message}</span>
            </p>
        )
    }

    if (message.kind === "system") {
        return (
            <p className="break-words">
                <span className="text-zinc-500">[{message.time}]</span>{" "}
                <span className="text-amber-400">{message.message}</span>
            </p>
        )
    }

    return (
        <p className="break-words">
            <span className="text-zinc-500">[{message.time}]</span>{" "}
            <span className="text-yellow-300/90">{message.message}</span>
        </p>
    )
}

export function ChatFeedClient({ initialFeed }: { initialFeed: ChatFeedData }) {
    const [feed, setFeed] = useState(initialFeed)

    useEffect(() => {
        const interval = setInterval(async () => {
            try {
                const response = await fetch("/api/minecraft/chat", { cache: "no-store" })
                if (!response.ok) return
                const data = (await response.json()) as ChatFeedData
                if (Array.isArray(data.messages)) setFeed(data)
            } catch {
                // transient error, the next tick retries
            }
        }, 10_000)

        return () => clearInterval(interval)
    }, [])

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-3">
                <MessageSquare className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Server chat</h2>
                {feed.demo ? (
                    <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                        Demo
                    </span>
                ) : (
                    <span className="flex items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400">
                        <span className="size-1.5 rounded-full bg-green-400" />
                        Live
                    </span>
                )}
            </div>

            <div className="flex max-h-72 flex-col gap-1.5 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 font-mono text-sm">
                {feed.messages.map((message) => (
                    <ChatLine key={message.id} message={message} />
                ))}
            </div>

            <p className="text-xs text-zinc-500">
                {feed.demo
                    ? "Placeholder messages. Run the chat bridge script on your server host to show real chat."
                    : "Live from the server log, refreshing every 10 seconds."}
            </p>
        </section>
    )
}
