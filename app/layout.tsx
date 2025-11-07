import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sign Up | Nourish",
  description: "Sign up for Nourish",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white-neutral text-neutral-900">
        {children}
      </body>
    </html>
  );
}

