import { readdir } from "node:fs/promises"
import path from "node:path"


export default async function Images() {
    const assetPath = path.join(process.cwd(), "public", "assets")
    const entries = await readdir(assetPath, { withFileTypes: true });

    console.log(entries)
    return (
        <div className=" flex flex-col">
            {entries.map((entry) => (
                <div key={entry.name}>
                    {entry.name}
                </div>
            ))}
        </div>
    )
}