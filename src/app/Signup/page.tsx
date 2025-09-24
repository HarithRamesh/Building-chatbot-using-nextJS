// "use client";
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
// import React from "react";
// import axios from "axios";

// export default function SignUpPage() {
//   const [confirmPassword, setConfirmPassword] = React.useState("");
//   const [user, setUser] = React.useState({
//     emailOrPhoneNumber: "",
//     password: "",
//   });
//   const createUser = async() => {
//     let requestParameter = {} as {email?: string, phone?: string, password: string};
//     try {
//       if(user.emailOrPhoneNumber.includes('@')) {
//         requestParameter.email = user.emailOrPhoneNumber;
//       } else {
//         requestParameter.phone = user.emailOrPhoneNumber;
//       }
//        await axios.post('/api/user-onboarding', {...requestParameter, password: user.password});
//     } catch(err) {
//       console.log("Error creating user", err);
//     }
//   }

//   return (
//     <div className = "h-screen w-full bg-[url('/images/background-image.jpeg')] bg-cover bg-center">
//       <div
//         className="flex flex col item-center
//              justify-center min h-screen py-25"
//       >
//         <Card
//           className="w-100 h-110"
//           style={{
//             backgroundColor: "rgb(5, 10, 42)",
//             color: "white",
//           }}
//         >
//           <CardHeader>
//             <CardTitle className="text-3xl font-semibold tracking-tight text-white sm:text-5xl text-center">
//               Sign Up
//             </CardTitle>
//           </CardHeader>
//           <CardContent style={{ alignItems: "center", textAlign: "center" }}>
//             <form>
//               <input
//                 className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 type="text"
//                 placeholder="Email or mobile number"
//                 value={user.emailOrPhoneNumber}
//                 required
//                 onChange={(e) => setUser({ ...user, emailOrPhoneNumber: e.target.value })}
//               />
//               <input
//                 className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 type="password"
//                 placeholder="Password"
//                 required
//                 value={user.password}
//                 onChange={(e) => setUser({ ...user, password: e.target.value })}
//               />
//                <input
//                 className="w-full p-3 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 type="password"
//                 placeholder="confirm Password"
//                 required
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//               />
//             </form>
//             <button 
//             className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-600 hover:text-white"
//             onClick={() => createUser()}>
//               Sign Up
//               </button>
//             <div className="mt-4">
//             <a href="/login" className="text-green-300 ml-4">Already have an account? Sign In</a>
//             </div> 
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
