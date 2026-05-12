"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
    } catch {}
    router.replace("/login");
  }, [router]);

  return null;
}

