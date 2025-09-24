import { NextResponse, NextRequest } from "next/server";
import User from "@/models/userModel"
import {connect} from "@/dbConfig/dbConfig";
import jwt from "jsonwebtoken";

export async function POST(req:NextRequest) {
    const reqBody = await req.json() as {email_or_phoneNo: string, password?: string, isOtpLogin: boolean};
    console.log("Request body:", reqBody);
    if(reqBody.isOtpLogin) {
        const findUserByMobileNo = await User.findOne({email_or_phoneNo: reqBody.email_or_phoneNo});
        if(!findUserByMobileNo) {
            return NextResponse.json({message: "User not found"}, {status: 404});
        }
        const generateToken = jwt.sign(
            {email_or_phoneNo: findUserByMobileNo.email_or_phoneNo, id: findUserByMobileNo._id}, findUserByMobileNo.password, {expiresIn: '10m'});
        return NextResponse.json({message: "OTP sent successfully", token: generateToken}, {status: 200});
    }

}

export async function GET(req:NextRequest) {
    const reqHeader = req.headers;
    const token = reqHeader && reqHeader.get('Authorization')?.split(' ')[1];
    console.log("Token", token);
    return NextResponse.json({message: "GET request received"}, {status: 200});
   
}

connect();