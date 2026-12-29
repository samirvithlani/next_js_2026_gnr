//localhost:3000/api/users

import { NextRequest, NextResponse } from "next/server";

//GET : localhost:3000/api/users
export async function GET(req:NextRequest){

        return NextResponse.json({
            message:"users api called..."
        })
}
export async function POST(req:NextRequest) {
    
    //nodejs -> req.body
    const body = await req.json()
    console.log("body",body)
    return NextResponse.json({
        message:"post api called...",
        data:body
    })
}