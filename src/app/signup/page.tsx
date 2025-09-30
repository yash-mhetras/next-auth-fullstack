"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";


export default function SignupPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
        username: "",
    })
  
    const [loading, setLoading] = React.useState(false);

    const onSignup = async () => {
        try{
            setLoading(true);
            const response=await axios.post("/api/users/signup",user);
            router.push('/login');
        }catch(error:any){
            toast.error(error.message);
        }
        finally{
            setLoading(false);
        }
    }


    return (
    <div className="flex flex-col items-center h-screen justify-center bg-zinc-900">
        <div className="h-[420px] w-[460px] flex flex-col items-center  justify-center border border-zinc-500 rounded-[20px] bg-zinc-800">
        <h1>{loading ? "Processing" : "Signup"}</h1>
        <hr /> <br/>
        <label htmlFor="username">username</label>
        <input 
        className="p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-white"
            id="username"
            type="text"
            value={user.username}
            onChange={(e) => setUser({...user, username: e.target.value})}
            placeholder="username"
            />
        <label htmlFor="email">email</label>
        <input 
        className="p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-white"
            id="email"
            type="text"
            value={user.email}
            onChange={(e) => setUser({...user, email: e.target.value})}
            placeholder="email"
            />
        <label htmlFor="password">password</label>
          <input 
        className="p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-white"
            id="password"
            type="text"
            value={user.password}
            onChange={(e) => setUser({...user, password: e.target.value})}
            placeholder="password"
            />
            <button
            onClick={onSignup}
            className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 cursor-pointer">Signup</button>
            <Link href="/login">Already have account?</Link>
            </div>
        </div>
    )

}