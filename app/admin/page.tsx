"use client";
import dynamic from "next/dynamic";
const Panneau = dynamic(() => import("./panneau"), { ssr: false });
export default function Page() { return <Panneau />; }
