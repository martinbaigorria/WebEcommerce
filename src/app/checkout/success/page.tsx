import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-[#06080F] text-white flex items-center justify-center px-5 pt-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 size={28} className="text-emerald-400" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">¡Pago recibido!</h1>
          <p className="mt-2 text-white/55 text-sm leading-relaxed">
            Tu pago fue procesado correctamente. Te enviaremos un email con los detalles y coordinaremos la entrega a la brevedad.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/3 p-5 text-left space-y-2">
          <p className="text-xs text-white/40 uppercase tracking-wider">Próximos pasos</p>
          <ul className="text-sm text-white/65 space-y-1.5 list-disc list-inside">
            <li>Revisá tu email de confirmación</li>
            <li>Nos pondremos en contacto para coordinar envío</li>
            <li>Podés seguir explorando el portfolio</li>
          </ul>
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
