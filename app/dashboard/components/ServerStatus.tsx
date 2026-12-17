import { Server, Users, Wifi, WifiOff } from "lucide-react"
import { getServerStatus } from "@/lib/minecraft"
import { getPlayerList, isRconConfigured } from "@/lib/rcon"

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
    const [status, livePlayers] = await Promise.all([
        getServerStatus(),
        // the RCON player list is the source of truth when RCON is available
        isRconConfigured() ? getPlayerList().catch(() => null) : Promise.resolve(null),
    ])

    const online = livePlayers !== null || status.online
    const playersOnline = livePlayers?.online ?? status.playersOnline
    const playersMax = livePlayers?.max ?? status.playersMax
    const playerNames = livePlayers ? livePlayers.players : status.playerList.map((player) => player.name)
    const percent = playersMax > 0
        ? Math.min(100, Math.round((playersOnline / playersMax) * 100))
        : 0

    return (
        <section className="flex flex-col gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex flex-wrap items-center gap-3">
                <Server className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Minecraft server</h2>
                <Badge status={online ? "online" : status.demo ? "demo" : "offline"} />
                <span className="ml-auto truncate text-sm text-zinc-400">
                    {status.address ?? "not configured"}
                </span>
            </div>

            <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-green-400">{playersOnline}</span>
                <span className="pb-1 text-xl text-zinc-500">/ {playersMax || "?"}</span>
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
                    {online ? <Wifi className="size-4 text-green-400" /> : <WifiOff className="size-4 text-red-400" />}
                    {online ? "Reachable" : "Unreachable"}
                </span>
                {livePlayers !== null && (
                    <span className="text-green-400/80">player list live via RCON</span>
                )}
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
                {playerNames.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {playerNames.map((name) => (
                            <span
                                key={name}
                                className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-sm"
                            >
                                <span className="flex size-5 items-center justify-center rounded-full bg-green-500/20 text-[10px] font-bold text-green-400">
                                    {name.charAt(0).toUpperCase()}
                                </span>
                                {name}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-zinc-500">
                        {online ? "Nobody is online right now." : "Player list unavailable while the server is offline."}
                    </p>
                )}
            </div>

            {status.demo && livePlayers === null && (
                <p className="text-xs text-amber-400/80">
                    Demo data. Add MINECRAFT_SERVER_ADDRESS to your .env to show your real server here.
                </p>
            )}
        </section>
    )
}
