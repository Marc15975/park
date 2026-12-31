import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

const LONGITUD = 64;
const PARAMETROS = { N: 2 ** 15, r: 8, p: 1 };

function derivar(password: string, sal: Buffer, opciones: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, sal, LONGITUD, { ...opciones, maxmem: 64 * 1024 * 1024 }, (error, clave) =>
      error ? reject(error) : resolve(clave),
    );
  });
}

export async function cifrarPassword(password: string) {
  const sal = randomBytes(16);
  const clave = await derivar(password, sal, PARAMETROS);
  const { N, r, p } = PARAMETROS;
  return ["scrypt", N, r, p, sal.toString("base64"), clave.toString("base64")].join("$");
}

export async function verificarPassword(password: string, guardado: string) {
  const [algoritmo, N, r, p, sal, hash] = guardado.split("$");
  if (algoritmo !== "scrypt" || !hash) return false;
  const esperado = Buffer.from(hash, "base64");
  const clave = await derivar(password, Buffer.from(sal, "base64"), {
    N: Number(N),
    r: Number(r),
    p: Number(p),
  });
  return esperado.length === clave.length && timingSafeEqual(esperado, clave);
}
