import { exigirUsuario } from "@/lib/auth/dal";

export default async function PanelPage() {
  const usuario = await exigirUsuario();
  return <h1 className="text-2xl font-semibold">Hola, {usuario.nombre}</h1>;
}
