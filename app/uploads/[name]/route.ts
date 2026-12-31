import { readLocalImage } from "@/lib/storage/images";

// Sirve las imágenes locales. Son del catálogo, por eso no piden sesión.
export async function GET(_request: Request, { params }: RouteContext<"/uploads/[name]">) {
  const image = await readLocalImage((await params).name);
  if (!image) return new Response("No encontrado", { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "Content-Type": image.type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
