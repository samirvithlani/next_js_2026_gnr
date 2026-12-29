import { NextRequest, NextResponse } from "next/server";

export type Ctx={
    params:Promise<{id:string}>
}
//localhost:3000/api/users/111
export async function GET(req:NextRequest,{params}:Ctx) {

    const {id} = await params

    return NextResponse.json({
        message:"get by id api called",
        id:id
    },{status:200})
    
}
export async function DELETE(req:NextRequest,{params}:Ctx) {
    
    const {id} = await params

    return NextResponse.json({message:`${id} is deleted..`},{status:200})
}

export async function PUT(req:NextRequest,{params}:Ctx) {
    
    const {id} = await params
    const body = await req.json()

    return NextResponse.json({message:`${id} is updated..`,data:body},{status:200})
}