"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/shop/Navbar";

export function ConditionalNavbar() {
  const pathname = usePathname();

  if (pathname.startsWith("/studio-admin-917")) {
    return null;
  }

  return <Navbar />;
}
