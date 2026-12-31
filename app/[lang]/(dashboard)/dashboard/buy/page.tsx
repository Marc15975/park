import { getT } from "@/lib/i18n/server";
import { listCatalog } from "@/lib/data/catalog";
import { requireAccess } from "@/lib/auth/dal";
import { BuyForm } from "./buy-form";

export default async function BuyPage() {
  const t = await getT();
  const me = await requireAccess("/dashboard/my-purchases");
  const services = (await listCatalog()).flatMap((category) => category.services);

  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Comprar en línea")}</h1>
      {me.role !== "CUSTOMER" ? (
        <p className="mt-6">{t("Las compras en línea son para clientes. El personal vende desde Caja.")}</p>
      ) : services.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay servicios a la venta.")}</p>
      ) : (
        <BuyForm services={services.map(({ id, name, price }) => ({ id, name, price }))} />
      )}
    </>
  );
}
