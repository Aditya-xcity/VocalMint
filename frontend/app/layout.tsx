// Navbar aur Footer ko layout se connect kar rahe hai

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Website ke fonts define kar rahe hai

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// Browser tab ka title aur website description

export const metadata: Metadata = {
    title: "VocalMint",
    description: "Learn new words every day with VocalMint",
};

// Layout sabhi pages ke liye common rahega

export default function RootLayout({ children }: LayoutProps<"/">)
{
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">

                <Navbar />

                {/* Sidebar ke liye desktop par space rakhenge */}
                {/* Mobile mein bottom navigation ke liye padding */}

                <div className="flex min-h-screen flex-col pb-20 md:ml-60 md:pb-0">

                    {/* Children mein current page ka content aayega */}

                    <main className="flex-1">
                        {children}
                    </main>

                    {/* Footer sabhi pages ke bottom par dikhega */}

                    <Footer />

                </div>

            </body>
        </html>
    );
}