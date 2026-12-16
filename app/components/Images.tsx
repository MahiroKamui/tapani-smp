import { readdir } from "node:fs/promises"
import path from "node:path"
import ImageViewer, { type ViewerImage } from "./images-components/ImageViewer"

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg"])

function titleFromName(name: string) {
    return name
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ")
}

export default async function Images() {
    const assetPath = path.join(process.cwd(), "public", "assets")

    let names: string[] = []
    try {
        const entries = await readdir(assetPath, { withFileTypes: true })
        names = entries
            .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
            .map((entry) => entry.name)
    } catch {
        names = []
    }

    const images: ViewerImage[] = names
        .map((name) => ({
            src: `/assets/${name}`,
            name,
            title: titleFromName(name),
        }))
        .sort((a, b) => a.title.localeCompare(b.title))

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
                <h2 className="text-2xl text-green-400">Gallery</h2>
                <span className="text-sm text-zinc-400">
                    {images.length} {images.length === 1 ? "picture" : "pictures"}
                </span>
            </div>
            <ImageViewer images={images} />
        </div>
    )
}
