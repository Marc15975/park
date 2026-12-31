import { listCatalog } from "@/lib/data/catalog";
import { toCents } from "@/lib/money";
import { VisitPlanner } from "./visit-planner";

const serif = "font-(family-name:--font-serif-public) font-bold";

/** La tarjeta superpuesta de siempre, ahora con cifras reales del parque. */
export async function ParkFigures() {
  const categories = await listCatalog();
  const services = categories.flatMap((category) => category.services);
  if (services.length === 0) return null;
  const cheapest = services.reduce((a, b) => (toCents(b.price) < toCents(a.price) ? b : a));

  return (
    <dl className="mt-8 grid grid-cols-3 divide-x divide-[#e7e7e7]">
      {[
        ["Atracciones y entradas", String(services.length)],
        ["Categorías", String(categories.length)],
        ["Desde", `Bs ${cheapest.price}`],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse px-2">
          <dt className="text-xs font-light text-[#555] sm:text-sm">{label}</dt>
          <dd className={`${serif} text-2xl text-[#2f7d3b] sm:text-4xl`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export async function Attractions() {
  const categories = await listCatalog();
  if (categories.length === 0) return <p className="mt-8 text-center">Pronto habrá atracciones.</p>;
  return <VisitPlanner categories={categories} />;
}
