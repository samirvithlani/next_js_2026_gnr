
"use client"

import { UserType } from "@/lib/types";
import axios from "axios";
import { useEffect, useState } from "react";

export default function UserListComponent() {

    const [users, setUsers] = useState<UserType[]>([]);

    async function DeleteUser(id:string) {
        
        const  {data,status} = await axios.delete(`https://node5.onrender.com/user/user/${id}`)
        //api resposne status 204
        if(status==204){
            //alert("user deleted..")
            loadUserList()
        }
    }

    async function loadUserList() {
        try {
            const { data } = await axios.get(
                "https://node5.onrender.com/user/user/"
            );
            setUsers(data.data);
        } catch (error) {
            console.error("Error loading users:", error);
        }
    }

    useEffect(() => {
        loadUserList();
    }, []);

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-6xl rounded-lg bg-white p-6 shadow">

                <h1 className="mb-6 text-2xl font-bold text-gray-800">
                    USER LIST
                </h1>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">

                        <thead>
                            <tr className="bg-gray-800 text-white">
                                <th className="px-4 py-3">ID</th>
                                <th className="px-4 py-3">NAME</th>
                                <th className="px-4 py-3">EMAIL</th>
                                <th className="px-4 py-3">AGE</th>
                                <th className="px-4 py-3">STATUS</th>
                                <th className="px-4 py-3">ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => {
                                return (
                                    <tr
                                        key={user._id}
                                        className="border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="px-4 py-3 text-sm text-gray-600">
                                            {user._id}
                                        </td>

                                        <td className="px-4 py-3 font-medium text-gray-800">
                                            {user.name}
                                        </td>

                                        <td className="px-4 py-3 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="px-4 py-3 text-gray-600">
                                            {user.age}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                    user.isActive
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                            >
                                                {user.isActive
                                                    ? "Active"
                                                    : "Not Active"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            <button onClick={()=>{DeleteUser(user._id)}}
                                                className="rounded bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600"
                                            >
                                                DELETE
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {users.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-8 text-center text-gray-500"
                                    >
                                        No users found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>
        </main>
    );
}
