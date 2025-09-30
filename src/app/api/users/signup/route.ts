import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel"
import bcryptjs from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

connect();

export async function POST(request:NextRequest){
    try{
        const reqbody=await request.json();
        const {username,email,password}=reqbody;
       const user= await User.findOne({email});
       if(user){
        return NextResponse.json({error:"user already exist"},{status:400});
       }
       const salt=await bcryptjs.genSalt(10);
       const hashedpassword=await bcryptjs.hash(password,salt);

       const newUser=new User({
        username,
        email,
        password:hashedpassword
       })
       const saveduser=await newUser.save();
       return NextResponse.json({message:"user created successfully",success:true,saveduser});


    }
    catch({error}:any){
       return NextResponse.json({error:error.message},{status:500})
    }

}