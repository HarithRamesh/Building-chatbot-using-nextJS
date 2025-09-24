import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WeChatApp",
  description: "AI powered WeChat application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
