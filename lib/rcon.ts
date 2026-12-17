import { Rcon } from "rcon-client"

const DEFAULT_PORT = 25575

type RconConfig = {
    host: string
    port: number
    password: string
}

function getConfig(): RconConfig | null {
    const host = process.env.MINECRAFT_RCON_HOST
    const password = process.env.MINECRAFT_RCON_PASSWORD
    if (!host || !password) return null

    return {
        host,
        port: Number(process.env.MINECRAFT_RCON_PORT ?? DEFAULT_PORT),
        password,
    }
}

export function isRconConfigured() {
    return getConfig() !== null
}

/** Runs a console command on the server and returns its response. */
export async function runCommand(command: string): Promise<string> {
    const config = getConfig()
    if (!config) {
        throw new Error("RCON is not configured. Set MINECRAFT_RCON_HOST and MINECRAFT_RCON_PASSWORD in .env")
    }

    const rcon = await Rcon.connect(config)
    try {
        return await rcon.send(command)
    } finally {
        rcon.end()
    }
}

export type PlayerList = {
    online: number
    max: number
    players: string[]
}

/** Parses the response of the vanilla "list" command. */
export async function getPlayerList(): Promise<PlayerList | null> {
    const response = await runCommand("list")

    // Example: "There are 2 of a max of 20 players online: Ronya, Boowe"
    const match = response.match(/There are (\d+) of a max of (\d+) players online:?(.*)/i)
    if (!match) return null

    return {
        online: Number(match[1]),
        max: Number(match[2]),
        players: match[3]
            .split(",")
            .map((player) => player.trim())
            .filter(Boolean),
    }
}
