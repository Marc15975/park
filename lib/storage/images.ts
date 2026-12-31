import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";
import { IMAGE_TYPES, type ImageExtension } from "@/lib/validation/image";

// Con credenciales de Vercel Blob se usa Blob; sin ellas, la carpeta local `uploads/`.
const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

const LOCAL_PREFIX = "/uploads/";
const LOCAL_NAME = /^[0-9a-f-]{36}\.(jpg|png|webp)$/;
const localPath = (name: string) => path.join(process.cwd(), "uploads", name);

export async function saveImage(bytes: Buffer, extension: ImageExtension) {
  const name = `${randomUUID()}.${extension}`;
  if (blobEnabled()) {
    const blob = await put(`services/${name}`, bytes, {
      access: "public",
      contentType: IMAGE_TYPES[extension],
    });
    return blob.url;
  }
  if (process.env.VERCEL) throw new Error("Falta configurar Vercel Blob");
  await mkdir(path.join(process.cwd(), "uploads"), { recursive: true });
  await writeFile(localPath(name), bytes);
  return LOCAL_PREFIX + name;
}

/** No falla: una imagen huérfana es preferible a romper la operación ya guardada. */
export async function removeImage(url: string) {
  try {
    if (url.startsWith("https://")) await del(url);
    else if (LOCAL_NAME.test(url.slice(LOCAL_PREFIX.length))) {
      await unlink(localPath(url.slice(LOCAL_PREFIX.length)));
    }
  } catch (error) {
    console.error("No se pudo borrar la imagen", url, error);
  }
}

export async function readLocalImage(name: string) {
  const extension = LOCAL_NAME.exec(name)?.[1] as ImageExtension | undefined;
  if (!extension) return null;
  try {
    return { bytes: await readFile(localPath(name)), type: IMAGE_TYPES[extension] };
  } catch {
    return null;
  }
}
