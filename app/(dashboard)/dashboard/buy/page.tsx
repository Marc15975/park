import { listCatalog } from "@/lib/data/catalog";
import { requireAccess } from "@/lib/auth/dal";
import { BuyForm } from "./buy-form";

export default async function BuyPage() {
  const me = await requireAccess("/dashboard/my-purchases");
  const services = (await listCatalog()).flatMap((category) => category.services);

  return (
    <>
      <h1 className="text-2xl font-semibold">Comprar en línea</h1>
      {me.role !== "CUSTOMER" ? (
        <p className="mt-6">Las compras en línea son para clientes. El personal vende desde Caja.</p>
      ) : services.length === 0 ? (
        <p className="mt-6">Todavía no hay servicios a la venta.</p>
      ) : (
        <BuyForm services={services.map(({ id, name, price }) => ({ id, name, price }))} />
      )}
    </>
  );
}
