//localhost:3000/api/users

import { connectDB } from "@/lib/db";
import { Category } from "@/models/category";
import { User } from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

//GET : localhost:3000/api/users
export async function GET(req: NextRequest) {
  await connectDB();
  const users = await User.find({});
  //const users = await User.find({}).populate("categoryId") if errro check next line
  //const users = await User.find({}).populate({path:"categoryId",model:Category})
  return NextResponse.json({
    data: users,
    message: "users api called...",
  });
}
export async function POST(req: NextRequest) {
  //nodejs -> req.body
  const body = await req.json();
  console.log("body", body);

  const savedUser = await User.create(body);

  return NextResponse.json(
    {
      message: "post api called...",
      data: savedUser,
    },
    { status: 201 },
  );
}
