import QRCode from "qrcode";

/** Enlace que va dentro del QR. `APP_URL` es la dirección pública de la app. */
export function verificationUrl(code: string) {
  const base = process.env.APP_URL || "http://localhost:3000";
  return `${base.replace(/\/+$/, "")}/verify/${code}`;
}

/** El QR como PNG en una URL `data:`, que sirve igual para la página y para el PDF. */
export function qrDataUrl(text: string) {
  return QRCode.toDataURL(text, { width: 480, margin: 2, errorCorrectionLevel: "M" });
}
