import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="font-bold text-sm text-foreground">Ivan A. TERYDA</p>
            <p className="text-[11px] text-muted-foreground/60 mt-0.5">
              Mosaiquista, muralista y tecnico superior en mosaico artistico
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/#herramientas-discapacidad" className="hover:text-foreground transition-colors">Herramientas</Link>
            <Link href="/#arte-caballete-mosaico" className="hover:text-foreground transition-colors">Arte</Link>
            <Link href="/#obras-muralistas" className="hover:text-foreground transition-colors">Murales</Link>
            <Link href="/carrito" className="hover:text-foreground transition-colors">Carrito</Link>
          </nav>
          <p className="text-[10px] text-muted-foreground/40">
            © {new Date().getFullYear()} Ivan. Todos los derechos reservados. Desarrollado por{" "}
            <a
              href="https://saturnopixel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              SaturnoPixel
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
