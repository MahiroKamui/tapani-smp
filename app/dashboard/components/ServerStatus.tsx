import { Server, Users, Wifi, WifiOff } from "lucide-react"
import { getServerStatus } from "@/lib/minecraft"

function Badge({ status }: { status: "online" | "offline" | "demo" }) {
    const styles = {
        online: "border-green-500/40 bg-green-500/10 text-green-400",
        offline: "border-red-500/40 bg-red-500/10 text-red-400",
        demo: "border-amber-500/40 bg-amber-500/10 text-amber-400",
    }[status]

    return (
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles}`}>
            {status === "online" ? "Online" : status === "offline" ? "Offline" : "Demo"}
        </span>
    )
}

export async function ServerStatusCard() {
    const status = await getServerStatus()
    const percent = status.playersMax > 0
        ? Math.min(100, Math.round((status.playersOnline / status.playersMax) * 100))
        : 0

    return (
        <section className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-center gap-3">
                <Server className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Minecraft server</h2>
                <Badge status={status.demo ? "demo" : status.online ? "online" : "offline"} />
                <span className="ml-auto truncate text-sm text-zinc-400">
                    {status.address ?? "not configured"}
                </span>
            </div>

            <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-green-400">{status.playersOnline}</span>
                <span className="pb-1 text-xl text-zinc-500">/ {status.playersMax || "?"}</span>
                <span className="flex items-center gap-1 pb-2 pl-2 text-sm text-zinc-400">
                    <Users className="size-4" /> players online
                </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{ width: `${percent}%` }}
                />
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-zinc-400">
                <span>Version: <span className="text-zinc-200">{status.version ?? "unknown"}</span></span>
                <span>Software: <span className="text-zinc-200">{status.software ?? "unknown"}</span></span>
                <span className="flex items-center gap-1">
                    {status.online ? <Wifi className="size-4 text-green-400" /> : <WifiOff className="size-4 text-red-400" />}
                    {status.online ? "Reachable" : "Unreachable"}
                </span>
            </div>

            {status.motd.length > 0 && (
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 font-mono text-sm text-zinc-300">
                    {status.motd.map((line, index) => (
                        <div key={index}>{line}</div>
                    ))}
                </div>
            )}

            <div className="flex flex-col gap-2">
                <h3 className="text-sm font-medium text-zinc-400">Who&apos;s online</h3>
                {status.playerList.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {status.playerList.map((player) => (
                            <span
                                key={player.uuid ?? player.name}
                                className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm"
                            >
                                <span className="flex size-5 items-center justify-center rounded-full bg-green-500/20 text-[10px] font-bold text-green-400">
                                    {player.name.charAt(0).toUpperCase()}
                                </span>
                                {player.name}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-zinc-500">
                        {status.online ? "Nobody is online right now." : "Player list unavailable while the server is offline."}
                    </p>
                )}
            </div>

            {status.demo && (
                <p className="text-xs text-amber-400/80">
                    Demo data. Add MINECRAFT_SERVER_ADDRESS to your .env to show your real server here.
                </p>
            )}
        </section>
    )
}
