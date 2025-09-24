"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React, { useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const verificationIdRef = useRef("");
  const otpTokenRef = useRef("");
  const [otp, setOtp] = React.useState("");
  const [isLogedIn, setIsLogedIn] = React.useState(false);
  const [user, setUser] = React.useState({
    name: "",
    phone: "",
  });

  const verifyOtp = async () => {
    await axios
      .get("/api/validate-otp", {
        params: user,
        headers: {
          verificationId: verificationIdRef.current,
          OTP: otp,
          token: otpTokenRef.current,
        },
      })
      .then(() => router.push("/"))
      .catch(() => {
        alert("Oops!! OTP verification failed, Please verify the otp again");
      });
  };

  const authenticateAndGenerateOtp = async () => {
    let requestParameter = {} as {
      name?: string;
      phone: string;
    };
    try {
      requestParameter.phone = user.phone;
      if (requestParameter.phone.length !== 10) {
        alert("Please enter a valid 10-digit mobile number");
        throw new Error("Invalid mobile number");
      }
      alert(`Authenticating user and generating OTP for:  ${user.phone}`);

      const validationToken: {
        message: string;
        status: number;
        data: { message: string; otpToken: string; verify: string };
      } = await axios.post("/api/send-otp", user);
      if (validationToken.message === "User not found") {
        alert("User not found. Please sign up first.");
        throw new Error("User not found");
      }
      if (validationToken.status === 200) {
        const verificationCode = validationToken.data.verify;
        const otpToken = validationToken.data.otpToken;
        verificationIdRef.current = verificationCode;
        otpTokenRef.current = otpToken;
      }
    } catch (err) {
      throw err;
    }
  };

  const handleClick = () => {
    setIsLogedIn(true);
    authenticateAndGenerateOtp();
  };

  return (
    <div className="h-screen w-full bg-[url('/images/background-image.jpeg')] bg-cover bg-center">
      <div
        className="flex flex col item-center
             justify-center min h-screen py-25"
      >
        <Card
          className="w-100 h-94"
          style={{
            backgroundColor: "rgb(5, 10, 42)",
            color: "white",
          }}
        >
          <CardHeader>
            <CardTitle className="text-3xl font-semibold tracking-tight text-white sm:text-5xl text-center">
              Login
            </CardTitle>
          </CardHeader>
          <CardContent style={{ alignItems: "center", textAlign: "center" }}>
            <div>
              {!isLogedIn ? (
                <div>
                  <form>
                    <input
                      className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      type="text"
                      placeholder="Your name"
                      value={user.name}
                      onChange={(e) =>
                        setUser({ ...user, name: e.target.value })
                      }
                    />
                    <input
                      className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      type="text"
                      placeholder="mobile number"
                      value={user.phone}
                      required
                      onChange={(e) =>
                        setUser({ ...user, phone: e.target.value })
                      }
                    />
                  </form>
                  <button
                    className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-600 hover:text-white"
                    onClick={handleClick}
                  >
                    Login with OTP
                  </button>
                </div>
              ) : (
                <div>
                  <form>
                    <input
                      className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                  </form>
                  <button
                    className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-600 hover:text-white"
                    onClick={verifyOtp}
                  >
                    Verify OTP
                  </button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
