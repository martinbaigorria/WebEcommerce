"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/components/shop/CartProvider";

export function CartFloatingButton() {
  const { count } = useCart();

  return (
    <motion.div
      className="fixed right-5 bottom-5 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link
        href="/carrito"
        className="relative inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 font-semibold shadow-2xl"
      >
        <ShoppingCart size={18} /> Carrito
        <span className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-black text-white text-xs px-1">
          {count}
        </span>
      </Link>
    </motion.div>
  );
}
