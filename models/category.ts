import mongoose, { InferSchemaType, Model, Schema } from "mongoose";

const categorySchema = new Schema({
    name:{
        type:String,
        trim:true,
    },
   

})

//inferSchema use for type script
export type CategoryDoc = InferSchemaType<typeof mongoose>

export const Category:Model<CategoryDoc> = (mongoose.models.category as Model<CategoryDoc>)||mongoose.model<CategoryDoc>("category",categorySchema)


