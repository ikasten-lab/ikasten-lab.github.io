import Link from "next/link";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <Container className="flex flex-col gap-3 py-8 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Ikasten · HRxAI · Salta</p>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/terminos/" className="hover:text-accent">
            Términos y privacidad
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
