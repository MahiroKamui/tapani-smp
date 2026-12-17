"use client"

import { useState, useTransition } from "react"
import { Terminal } from "lucide-react"
import { runSayCommand, type SayResult } from "../actions"

export function ConsoleCard({ configured }: { configured: boolean }) {
    const [message, setMessage] = useState("")
    const [result, setResult] = useState<SayResult | null>(null)
    const [pending, startTransition] = useTransition()

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (pending || !configured) return

        startTransition(async () => {
            const response = await runSayCommand(message)
            setResult(response)
            if (response.ok) setMessage("")
        })
    }

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-3">
                <Terminal className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Console</h2>
                <span className="rounded-full border border-green-500/40 bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400">
                    Admin
                </span>
            </div>

            {configured ? (
                <form
                    onSubmit={submit}
                    className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2 font-mono text-sm transition focus-within:border-green-500/50"
                >
                    <span className="shrink-0 text-green-400">say</span>
                    <input
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hello everyone!"
                        maxLength={200}
                        disabled={pending}
                        className="min-w-0 flex-1 bg-transparent text-zinc-100 outline-none placeholder:text-zinc-600"
                    />
                    <button
                        type="submit"
                        disabled={pending || !message.trim()}
                        className="shrink-0 cursor-pointer rounded-full bg-green-500 px-4 py-1 text-xs font-medium text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {pending ? "Sending..." : "Send"}
                    </button>
                </form>
            ) : (
                <p className="rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-500">
                    RCON is not configured. Add MINECRAFT_RCON_HOST, MINECRAFT_RCON_PORT and
                    MINECRAFT_RCON_PASSWORD to your .env to enable the console.
                </p>
            )}

            {result && (
                <p className={`font-mono text-xs ${result.ok ? "text-zinc-400" : "text-red-400"}`}>
                    {result.ok ? result.response : result.error}
                </p>
            )}
        </section>
    )
}
