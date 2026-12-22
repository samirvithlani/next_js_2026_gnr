"use client"
import { UserType } from "@/lib/types";
import axios from "axios";
import { useForm } from "react-hook-form";

export default function CreateUserComponent(){


    const{register,handleSubmit}=useForm<UserType>()

    async function submitHandler (formData:UserType){
        //api POST
        const {data} = await axios.post("https://node5.onrender.com/user/user/",formData)
        
    }

    return <main>
        <form onSubmit={handleSubmit(submitHandler)}>
            <div>
                <label>NAME</label>
                <input type="text" {...register("name")}></input>
            </div>
            
            <div>
                <label>EMAIL</label>
                <input type="text" {...register("email")}></input>
            </div>
            <div>
                <label>AGE</label>
                <input type="text" {...register("age")}></input>
            </div>
            <div>
                <label>PASSWORD</label>
                <input type="text" {...register("password")}></input>
            </div>
            <div>
                ACTIVE : <input type="radio" {...register("isActive")} value="true"></input>
                NOT ACTIVE : <input type="radio" {...register("isActive")} value="false"></input>
            </div>
            <div>
                <label>NAME</label>
                <input type="submit"></input>
            </div>
        </form>
    </main>
    



}