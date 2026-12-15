import Images from "@/app/components/Images";
import Details from "@/app/components/Details";


export default function Home() {
    return (
        <div className="flex flex-col flex-1 bg-zinc-950 font-sans text-white">

            <div className="flex flex-row ">
                <div className="w-4/12 backdrop-brightness-90 m-20 mt-60 ">
                    <Details />
                </div>
                <div className="w-4/12 h-fit backdrop-brightness-90 m-20 mt-60 ">
                    <Images />
                </div>
            </div>
        </div>
    );
}
