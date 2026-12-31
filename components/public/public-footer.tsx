// Iconos propios: la librería de iconos no incluye marcas.
const SOCIAL = [
  { label: "Facebook", href: "#", path: "M14 8h3V4h-3c-2.8 0-4.5 1.9-4.5 4.6V11H7v4h2.5v7h4v-7H17l.6-4h-4.1V9c0-.6.2-1 .5-1Z" },
  { label: "Instagram", href: "#", path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4.5-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" },
  { label: "Twitter", href: "#", path: "M22 6c-.8.4-1.6.6-2.4.7a4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 5a4 4 0 0 0 1.3 5.4 4 4 0 0 1-1.9-.5 4 4 0 0 0 3.3 4 4 4 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.3 8.3 0 0 1 2 18.5 11.6 11.6 0 0 0 20 8.8v-.5A8 8 0 0 0 22 6Z" },
  // El mismo enlace que tenía el sistema anterior.
  { label: "YouTube", href: "https://youtu.be/dQw4w9WgXcQ", path: "M22 12c0 2-.2 3.4-.4 4.3a2.6 2.6 0 0 1-1.8 1.8c-1.6.4-7.8.4-7.8.4s-6.2 0-7.8-.4a2.6 2.6 0 0 1-1.8-1.8C2.2 15.400 2 14 2 12s.2-3.4.4-4.3a2.6 2.6 0 0 1 1.8-1.8c1.600-.4 7.8-.4 7.8-.4s6.200 0 7.8.4a2.6 2.6 0 0 1 1.800 1.8c.2.9.4 2.3.4 4.3ZM10 15.200 15.200 12 10 8.800v6.4Z" },
];

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function PublicFooter() {
  const year = await currentYear();
  return (
    <footer className="bg-[#323232] px-4 py-16 text-center text-white lg:pt-[120px] lg:pb-[110px]">
      <ul className="flex justify-center gap-10">
        {SOCIAL.map(({ label, href, path }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              className="flex size-12 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-[#41a451]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                <path d={path} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-11 text-sm font-light text-white/50 lg:mt-[100px]">© {year} Monte Mayor. Todos los derechos reservados.</p>
    </footer>
  );
}
