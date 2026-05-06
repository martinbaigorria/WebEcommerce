import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";

export default function CheckoutPendingPage() {
  return (
    <main className="min-h-screen bg-[#06080F] text-white flex items-center justify-center px-5 pt-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <Clock size={28} className="text-amber-400" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">Pago pendiente</h1>
          <p className="mt-2 text-white/55 text-sm leading-relaxed">
            Tu pago está siendo procesado. Mercado Pago puede tardar unos minutos en confirmarlo. Te avisaremos por email cuando se acredite.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-saturn px-6 py-3 text-sm font-semibold text-white hover:bg-saturn-light transition-colors"
        >
          Volver al inicio <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
