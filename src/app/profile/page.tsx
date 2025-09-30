"use client";
import axios from "axios";
import Link from "next/link";
import React, {useEffect, useState} from "react";
import {toast} from "react-hot-toast";
import {useRouter} from "next/navigation";

export default function ProfilePage() {
    const router = useRouter()
    const [data, setData] = useState("nothing")
    const logout =async () => {       
        try {
            await axios.get('/api/users/logout')
            toast.success('Logout successful')
            router.push('/login')
        } catch (error:any) {
            console.log(error.message);
            toast.error(error.message)
        }
    
    }
    const getdetails=async()=>{
        try{
            const res=await axios.get('/api/users/me');
            setData(res.data.data.username)
        }catch(error:any){
             toast.error(error.message)
        }
    }
 


    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">

            <h1>Profile</h1>
            <hr />
            <h1 className="p-3 bg-amber-600 m-2 rounded-lg">{data==="nothing"? "Nothing":<Link href={`/profile/${data}`}>{data}</Link>}</h1>
    
            <p>Profile page</p>
        <hr />
               <button
        onClick={logout}
        className="bg-blue-500 mt-4 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
        >Logout</button>
                       <button
        onClick={getdetails}
        className="bg-green-500 mt-4 hover:bg-green-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
        >Getuserdetails</button>
        </div>
    )
}