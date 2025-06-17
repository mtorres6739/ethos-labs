"use client";
import { cn } from "@/lib/utils";
import { motion, MotionValue } from "framer-motion";
import React from "react";

export const GoogleGeminiEffect = ({
  pathLengths,
  title,
  description,
  className,
}: {
  pathLengths: MotionValue[];
  title?: string;
  description?: string;
  className?: string;
}) => {
  return (
    <div className={cn("sticky top-80", className)}>
      <p className="text-lg md:text-7xl font-normal pb-4 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-100 to-neutral-300">
        {title || "Build with Ethos Labs"}
      </p>
      <p className="text-xs md:text-xl font-normal text-center text-neutral-400 mt-4 max-w-lg mx-auto">
        {description || "Transform your client relationships with intuitive software solutions"}
      </p>
      <div className="w-full h-[890px] -top-60 md:-top-40 flex items-center justify-center bg-red-transparent absolute left-1/2 transform -translate-x-1/2">
        <a href="/contact" className="bg-slate-800 no-underline group cursor-pointer relative shadow-2xl shadow-zinc-900 rounded-full p-px text-xs font-semibold leading-6 text-white inline-block">
          <span className="absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <div className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10 ">
            <span>Get Started</span>
            <svg
              fill="none"
              height="16"
              viewBox="0 0 24 24"
              width="16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.75 8.75L14.25 12L10.75 15.25"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
        </a>
      </div>

      <svg
        width="1440"
        height="890"
        viewBox="0 0 1440 890"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-60 md:-top-40 w-full h-[890px] z-10"
      >
        <defs>
          <linearGradient
            id="firstGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#18CCFC" stopOpacity="0" />
            <stop offset="50%" stopColor="#18CCFC" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#6344F5" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id="secondGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#6344F5" stopOpacity="0" />
            <stop offset="50%" stopColor="#6344F5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#AE48FF" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id="thirdGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#AE48FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#AE48FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F16565" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id="fourthGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F16565" stopOpacity="0" />
            <stop offset="50%" stopColor="#F16565" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFC414" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient
            id="fifthGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFC414" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFC414" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#41D195" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <motion.path
          d="M1 387.5L1440 387.5"
          stroke="url(#firstGradient)"
          strokeWidth="2"
          fill="none"
          initial={{
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
          }}
          style={{
            pathLength: pathLengths[0],
          }}
        />
        <motion.path
          d="M1 387.5L1440 387.5"
          stroke="url(#secondGradient)"
          strokeWidth="2"
          fill="none"
          initial={{
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
          }}
          style={{
            pathLength: pathLengths[1],
          }}
        />
        <motion.path
          d="M1 387.5L1440 387.5"
          stroke="url(#thirdGradient)"
          strokeWidth="2"
          fill="none"
          initial={{
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
          }}
          style={{
            pathLength: pathLengths[2],
          }}
        />
        <motion.path
          d="M1 387.5L1440 387.5"
          stroke="url(#fourthGradient)"
          strokeWidth="2"
          fill="none"
          initial={{
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
          }}
          style={{
            pathLength: pathLengths[3],
          }}
        />
        <motion.path
          d="M1 387.5L1440 387.5"
          stroke="url(#fifthGradient)"
          strokeWidth="2"
          fill="none"
          initial={{
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
          }}
          style={{
            pathLength: pathLengths[4],
          }}
        />
      </svg>
    </div>
  );
};
