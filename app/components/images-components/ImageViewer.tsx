"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"

export type ViewerImage = {
    src: string
    name: string
    title: string
}

export default function ImageViewer({ images }: { images: ViewerImage[] }) {
    const [selected, setSelected] = useState<number | null>(null)

    const close = useCallback(() => setSelected(null), [])

    const showNext = useCallback(() => {
        setSelected((current) => current === null ? null : (current + 1) % images.length)
    }, [images.length])

    const showPrev = useCallback(() => {
        setSelected((current) => current === null ? null : (current - 1 + images.length) % images.length)
    }, [images.length])

    // Keyboard controls while the viewer is open
    useEffect(() => {
        if (selected === null) return

        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") close()
            if (event.key === "ArrowRight") showNext()
            if (event.key === "ArrowLeft") showPrev()
        }

        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [selected, close, showNext, showPrev])

    // Stop the page behind the viewer from scrolling
    useEffect(() => {
        if (selected === null) return

        const previous = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = previous
        }
    }, [selected])

    if (images.length === 0) {
        return <p className="text-zinc-400">No pictures in the assets folder yet.</p>
    }

    const current = selected === null ? null : images[selected]

    return (
        <>
            <div className="grid grid-cols-2 gap-3">
                {images.map((image, index) => (
                    <button
                        key={image.src}
                        type="button"
                        onClick={() => setSelected(index)}
                        className="group relative aspect-video overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:border-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                    >
                        <Image
                            src={image.src}
                            alt={image.title}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 truncate bg-black/60 px-2 py-1 text-left text-xs text-white opacity-0 transition group-hover:opacity-100">
                            {image.title}
                        </span>
                    </button>
                ))}
            </div>

            {current && selected !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.title}
                    onClick={close}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                >
                    <div
                        className="flex h-full w-full max-w-6xl flex-col"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 pb-3">
                            <p className="truncate text-lg text-white">{current.title}</p>
                            <div className="flex items-center gap-4 text-sm text-zinc-400">
                                <span>{selected + 1} / {images.length}</span>
                                <button
                                    type="button"
                                    onClick={close}
                                    aria-label="Close viewer"
                                    className="rounded-full px-2 text-2xl leading-none text-zinc-300 transition hover:text-white"
                                >
                                    &times;
                                </button>
                            </div>
                        </div>

                        <div className="relative flex-1">
                            <Image
                                src={current.src}
                                alt={current.title}
                                fill
                                sizes="90vw"
                                className="object-contain"
                            />

                            <button
                                type="button"
                                onClick={showPrev}
                                aria-label="Previous picture"
                                className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full bg-black/50 px-3 py-4 text-2xl text-white transition hover:bg-black/80"
                            >
                                &#8249;
                            </button>
                            <button
                                type="button"
                                onClick={showNext}
                                aria-label="Next picture"
                                className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full bg-black/50 px-3 py-4 text-2xl text-white transition hover:bg-black/80"
                            >
                                &#8250;
                            </button>
                        </div>

                        <p className="pt-3 text-center text-xs text-zinc-500">
                            {current.name} &middot; use arrow keys to browse, Esc to close
                        </p>
                    </div>
                </div>
            )}
        </>
    )
}
