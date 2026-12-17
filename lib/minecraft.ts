import { cacheLife } from "next/cache"

export type OnlinePlayer = {
    name: string
    uuid?: string
}

export type ServerStatus = {
    demo: boolean
    online: boolean
    address: string | null
    version: string | null
    software: string | null
    motd: string[]
    playersOnline: number
    playersMax: number
    playerList: OnlinePlayer[]
}

// Shape of the parts of https://api.mcsrvstat.us/3/<address> that we use
type McSrvStat = {
    online?: boolean
    version?: string
    software?: string
    motd?: { clean?: string[] }
    players?: {
        online?: number
        max?: number
        list?: { name: string; uuid: string }[]
    }
}

const DEMO_STATUS: ServerStatus = {
    demo: true,
    online: true,
    address: null,
    version: "1.21.4",
    software: "Paper",
    motd: ["Tapani SMP", "A place to build together"],
    playersOnline: 4,
    playersMax: 20,
    playerList: [
        { name: "Ronya" },
        { name: "Boowe" },
        { name: "DragonRider" },
        { name: "Fighter" },
    ],
}

/**
 * Reads the Minecraft server status from mcsrvstat.us.
 * Set MINECRAFT_SERVER_ADDRESS in .env (e.g. play.example.com or 1.2.3.4:25565)
 * to show real data. Without it, the dashboard shows demo data.
 */
export async function getServerStatus(): Promise<ServerStatus> {
    "use cache"
    cacheLife("minutes")

    const address = process.env.MINECRAFT_SERVER_ADDRESS?.trim()
    if (!address) {
        return DEMO_STATUS
    }

    try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(address)}`, {
            signal: AbortSignal.timeout(5000),
        })
        if (!response.ok) {
            throw new Error(`status request failed with ${response.status}`)
        }

        const data = (await response.json()) as McSrvStat
        const online = data.online === true

        return {
            demo: false,
            online,
            address,
            version: data.version ?? null,
            software: data.software ?? null,
            motd: data.motd?.clean ?? [],
            playersOnline: online ? (data.players?.online ?? 0) : 0,
            playersMax: online ? (data.players?.max ?? 0) : 0,
            playerList: online
                ? (data.players?.list ?? []).map((player) => ({ name: player.name, uuid: player.uuid }))
                : [],
        }
    } catch {
        return {
            demo: false,
            online: false,
            address,
            version: null,
            software: null,
            motd: [],
            playersOnline: 0,
            playersMax: 0,
            playerList: [],
        }
    }
}

