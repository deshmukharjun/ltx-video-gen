// src/app/page.tsx
"use client";
import Link from "next/link";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import { ArrowRight, Video, Sparkles } from "lucide-react";

export default function Home() {
  const [user] = useAuthState(auth);

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] items-center justify-center bg-black text-white px-6">
      <div className="text-center max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>Powered by LTX-2 Pro</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Cinematic AI Video <br /> 
          <span className="text-zinc-500">at your fingertips.</span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
          Transform text or images into high-fidelity video in seconds. 
          Professional grade generation for creators and engineers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href={user ? "/studio" : "/login"}
            className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-zinc-200 transition-all w-full sm:w-auto justify-center"
          >
            {user ? "Go to Studio" : "Start Generating"}
            <ArrowRight className="w-4 h-4" />
          </Link>
          
          <Link
            href="https://ltx.video"
            target="_blank"
            className="flex items-center gap-2 bg-zinc-900 text-zinc-300 border border-zinc-800 px-8 py-4 rounded-full font-semibold hover:bg-zinc-800 transition-all w-full sm:w-auto justify-center"
          >
            Explore LTX-2
          </Link>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-blue-600/10 blur-[120px] -z-10 rounded-full" />
    </div>
  );
}