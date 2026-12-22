
import { QuoteType } from "@/lib/quote";
import axios from "axios";
import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { Suspense, use } from "react";

async function Quote() {
    await connection()
    const date = new Date()
    const {data} = await axios.get<QuoteType>("https://dummyjson.com/quotes/random")
    return <main className="p-4">
        <h1 className="text-xl font-italic">{data.quote}</h1>
        <p className="texx-gray-500">{data.author}</p>
        <p className="text-xl text-blue-400">{date.toLocaleTimeString()}</p>
    </main>
    
}

export default function ISRPage (){

    return<Suspense fallback={<p>Loading...</p>}>
        <h1>DYNAMIC PAGE</h1>
            <Quote></Quote>
    </Suspense>
}