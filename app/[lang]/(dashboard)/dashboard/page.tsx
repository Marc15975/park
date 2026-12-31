import type { TextKey } from "@/lib/i18n/translate";
import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { PendingCart } from "@/components/pending-cart";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUser } from "@/lib/auth/dal";
import { navigationFor } from "@/lib/navigation";

export default async function DashboardPage() {
  const t = await getT();
  const user = await requireUser();
  const items = navigationFor(user.role).flatMap((group) => group.items);

  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Hola, {name}", { name: user.firstName })}</h1>
      <p className="mt-1 text-muted-foreground">{t("¿Qué quieres hacer hoy?")}</p>
      {user.role === "CUSTOMER" && <PendingCart />}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ href, label, description, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="block h-full rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <span className="mb-2 flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <CardTitle>{t(label as TextKey)}</CardTitle>
                  <CardDescription>{t(description as TextKey)}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
