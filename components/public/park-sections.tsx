import { getT } from "@/lib/i18n/server";
import { listCatalog } from "@/lib/data/catalog";
import { toCents } from "@/lib/money";
import { VisitPlanner } from "./visit-planner";

const serif = "font-heading font-bold";

/** La tarjeta superpuesta de siempre, ahora con cifras reales del parque. */
export async function ParkFigures() {
  const t = await getT();
  const categories = await listCatalog();
  const services = categories.flatMap((category) => category.services);
  if (services.length === 0) return null;
  const cheapest = services.reduce((a, b) => (toCents(b.price) < toCents(a.price) ? b : a));

  return (
    <dl className="mt-8 grid grid-cols-3 divide-x divide-border">
      {[
        [t("Atracciones y entradas"), String(services.length)],
        [t("Categorías"), String(categories.length)],
        [t("Desde"), `Bs ${cheapest.price}`],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse px-2">
          <dt className="text-xs font-light text-muted-foreground sm:text-sm">{label}</dt>
          <dd className={`${serif} text-2xl text-primary sm:text-4xl`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export async function Attractions() {
  const t = await getT();
  const categories = await listCatalog();
  if (categories.length === 0) return <p className="mt-8 text-center">{t("Pronto habrá atracciones.")}</p>;
  return <VisitPlanner categories={categories} />;
}
