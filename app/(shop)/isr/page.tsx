
import { QuoteType } from "@/lib/quote";
import axios from "axios";
import { cacheLife } from "next/cache";
import { Suspense, use } from "react";

async function Quote() {
    "use cache"
    cacheLife({revalidate:10})
    const date = new Date()
    //res
    //res.data
    const {data} = await axios.get<QuoteType>("https://dummyjson.com/quotes/random")
    return <main className="p-4">
        <h1 className="text-xl font-italic">{data.quote}</h1>
        <p className="texx-gray-500">{data.author}</p>
        <p className="text-xl text-blue-400">{date.toLocaleTimeString()}</p>
    </main>
    
}

export default function ISRPage (){

    return<Suspense fallback={<p>Loading...</p>}>
        <h1>ISR PAGE</h1>
            <Quote></Quote>
    </Suspense>
}