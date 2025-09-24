// import { NextResponse, NextRequest } from "next/server";
// import User from "@/models/userModel"
// import {connect} from "@/dbConfig/dbConfig";
// import bcryptjs from "bcryptjs"

// export async function POST(req:NextRequest) {
//     try {
//         const reqBody = await req.json()
//         console.log("Request body:", reqBody);
//         const {emailOrPhoneNumber, password} = reqBody;
//         const user = await User.find({email_or_phoneNo: emailOrPhoneNumber});
//         console.log("user", user);
//         if(user.length >  0) {
//             return NextResponse.json({message:"User already exists"});
//         }

//         // Hash password
//         const salt = await bcryptjs.genSalt(10);
//         const hashedPassword = await bcryptjs.hash(password, salt);
//         const newUser = new User({
//             email_or_phoneNo: emailOrPhoneNumber,
//             password: hashedPassword
//         });
//         await newUser.save();
//         console.log("New user created:", newUser);
//         return NextResponse.json({message:"User created successfully"}, {status: 201});
//     } catch(err) {
//         console.log("Something went wrong in user onboarding route", err);
//         return NextResponse.json({message: "Internal Server Error"}, {status: 500});
//     }
// }

// connect();