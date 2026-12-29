import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/aviso-legal">Aviso legal</Link>
      <Link href="/privacidad">Privacidad</Link>
      <Link href="/cookies">Política de cookies</Link>
      <CookieSettingsButton />
    </footer>
  );
}
