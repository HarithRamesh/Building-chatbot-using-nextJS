import { NextResponse, NextRequest } from "next/server";
import axios from "axios";


async function generateOtpAuthToken() {
  const baseUrl = process.env.MESSAGECENTRAL_API;
  const tokenApi = `${baseUrl}/auth/v1/authentication/token`;
  const otpToken = await axios.get(tokenApi, {
    params: {
      customerId: process.env.MESSAGECENTRAL_CUST_ID,
      key: process.env.MESSAGECENTRAL_PASSWORD,
      scope: "NEW",
    },
    headers: {
      accept: "*/*",
    }
  });
  return  otpToken.data.token;
  
}

async function generateOtp(mobileNo: string, otpToken: string) {
  console.log("mobileNo", mobileNo);
  console.log("otpToken", otpToken);
  const baseUrl = process.env.MESSAGECENTRAL_API;
  const otpgenApi = `${baseUrl}/verification/v3/send`;
  console.log("URL", otpgenApi);
  const otpApiResponse = await axios.post(
    otpgenApi,
    {},
    {
      params: {
        countryCode: "91",
        customerId: process.env.MESSAGECENTRAL_CUST_ID,
        flowType: "SMS",
        mobileNumber: mobileNo
      },
      headers: {
        authToken: otpToken
      },
    }
  );
  return otpApiResponse.data;
}

export async function POST(req: NextRequest) {
  try {
    const reqBody = (await req.json()) as { name?: string,  phone: string };
    const otpToken = await generateOtpAuthToken();
    const otpResponse = await generateOtp(reqBody.phone, otpToken);

    return NextResponse.json(
      { message: "OTP sent successfully", verify: otpResponse.data.verificationId, otpToken },
      { status: 200 }
    );
  } catch (err) {
    console.log("Error in POST /api/validate", err);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
