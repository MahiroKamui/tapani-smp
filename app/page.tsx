import { Suspense } from "react";
import Images from "@/app/components/Images";
import Details from "@/app/components/Details";


export default function Home() {
    return (
        <div className="flex flex-col flex-1 bg-zinc-950 font-sans text-white">

            <div className="flex flex-row ">
                <div className="w-4/12 m-20 mt-60 ">
                    <Details />
                </div>
                <div className="w-4/12 h-fit m-20 mt-50 ">
                    <Suspense fallback={
                        <div className="grid grid-cols-2 gap-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="aspect-video animate-pulse rounded-xl bg-zinc-900" />
                            ))}
                        </div>
                    }>
                        <Images />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
