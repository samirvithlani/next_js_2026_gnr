import mongoose from "mongoose";

const MONGO_URI = "mongodb://127.0.0.1:27017/gnr_next_2026"

//cache type
type MongooseCache={
    conn:typeof mongoose | null,
    promise:Promise<typeof mongoose> | null
}

//global this every reaload will not break connection

const g = globalThis as unknown as {_mongoose?:MongooseCache}
const cache :MongooseCache = (g._mongoose??={conn:null,promise:null})


export async function connectDB() {
    
    if(cache.conn) return cache.conn
    if(!cache.conn){
        console.log("mongo is establishing new connection")
        cache.promise = mongoose.connect(MONGO_URI)
    }
    try{
        cache.conn = await cache.promise;
    }
    catch(err){
        cache.promise = null
        throw err
    }
}