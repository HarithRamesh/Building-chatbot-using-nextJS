import { NextResponse, NextRequest } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/dbConfig/dbConfig";
import jwt from "jsonwebtoken";
import axios from "axios";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");
  const phone = searchParams.get("phone");
  const reqHeader = req.headers;
  const otp = reqHeader && reqHeader.get("OTP");
  const otpToken = reqHeader && reqHeader.get("token");
  const verificationId = reqHeader && reqHeader.get("verificationId");

  const baseUrl = process.env.MESSAGECENTRAL_API;
  const verifyOtpApi = `${baseUrl}/verification/v3/validateOtp`;

  if (!phone) {
    return NextResponse.json(
      { message: "Phone Number should not be empty" },
      { status: 400 }
    );
  }

  const otpVerificationResponse = await axios.get(verifyOtpApi, {
    params: {
      countryCode: "91",
      mobileNumber: phone,
      verificationId: verificationId,
      customerId: process.env.MESSAGECENTRAL_CUST_ID,
      code: otp,
    },
    headers: {
      authToken: otpToken,
    },
  });

  console.log("otpResponse", otpVerificationResponse.data.message)

  if (otpVerificationResponse.data.message === "SUCCESS") {
    try {
      const appToken = await createUserAndGenerateToken({ name, phone });
      console.log(appToken);
      return NextResponse.json(
        { message: "OTP verified successfully", token: appToken },
        { status: 200 }
      );
    } catch (err) {
      return NextResponse.json(
        {
          message: "Unable to create user",
          payload: { name, phone },
          reason: otpVerificationResponse.data.message,
        },
        { status: 505 }
      );
    }
  }

  return NextResponse.json(
    {
      message: "OTP verification failed",
      reason: otpVerificationResponse.data.message,
    },
    { status: 401 }
  );
}

async function createUserAndGenerateToken(body: {
  name: string | null;
  phone: string;
}) {
  try {
    await User.insertOne(body).then((user) => {
      console.log("User created successfully", user);
    });
    return jwt.sign(body, process.env.APP_SECRET_KEY!, { algorithm: "HS512" });
  } catch (err) {
    throw `Something went wrong in user creation in DB due to ${err}`;
  }
}

connect();
