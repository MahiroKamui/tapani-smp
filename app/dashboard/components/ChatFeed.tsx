import { MessageSquare } from "lucide-react"
import { getRecentChat, type ChatMessage } from "@/lib/minecraft"

function ChatLine({ message }: { message: ChatMessage }) {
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

export function ChatFeed() {
    const messages = getRecentChat()

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-3">
                <MessageSquare className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Server chat</h2>
                <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                    Demo
                </span>
            </div>

            <div className="flex max-h-72 flex-col gap-1.5 overflow-y-auto rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 font-mono text-sm">
                {messages.map((message) => (
                    <ChatLine key={message.id} message={message} />
                ))}
            </div>

            <p className="text-xs text-zinc-500">
                Placeholder messages for now. Wire this to your server&apos;s log or RCON to show real chat.
            </p>
        </section>
    )
}
