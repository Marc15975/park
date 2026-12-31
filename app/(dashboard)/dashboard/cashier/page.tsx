import { exigirAcceso } from "@/lib/auth/dal";

export default async function CajaPage() {
  await exigirAcceso("/dashboard/cashier");
  return (
    <>
      <h1 className="text-2xl font-semibold">Caja</h1>
      <p className="mt-2">Aquí se registrarán las ventas y los clientes.</p>
    </>
  );
}
