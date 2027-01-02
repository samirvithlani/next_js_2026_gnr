import mongoose, { InferSchemaType, Model, Schema } from "mongoose";

const userSchema = new Schema({
    name:{
        type:String,
        trim:true,
    },
    email:{
        type:String,
        trim:true,
        unique:true
    },
    password:{
        type:String,
    },
    age:{
        type:Number,
    },
    categoryId:{
        type:mongoose.Schema.ObjectId,
        ref:"category"
    }

})

//inferSchema use for type script
export type UserDoc = InferSchemaType<typeof mongoose>

//export const User:Model<UserDoc> = mongoose.model<UserDoc>("users",userSchema)

export const User:Model<UserDoc> = (mongoose.models.users as Model<UserDoc>)||mongoose.model<UserDoc>("users",userSchema)


