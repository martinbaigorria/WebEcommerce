import Link from "next/link";
import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";

export default function CheckoutFailurePage() {
  return (
    <main className="min-h-screen bg-[#06080F] text-white flex items-center justify-center px-5 pt-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center">
            <XCircle size={28} className="text-red-400" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">El pago no se procesó</h1>
          <p className="mt-2 text-white/55 text-sm leading-relaxed">
            Hubo un problema al procesar tu pago. Podés intentarlo nuevamente o contactarnos si el problema persiste.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/checkout"
            className="inline-flex items-center gap-2 rounded-full bg-saturn px-6 py-3 text-sm font-semibold text-white hover:bg-saturn-light transition-colors"
          >
            <RefreshCw size={14} /> Reintentar pago
          </Link>
          <Link
            href="/carrito"
            className="inline-flex items-center gap-2 rounded-full border border-white/18 px-6 py-3 text-sm font-semibold text-white/70 hover:bg-white/8 hover:text-white transition-all"
          >
            <ArrowLeft size={14} /> Ver carrito
          </Link>
        </div>
      </div>
    </main>
  );
}
