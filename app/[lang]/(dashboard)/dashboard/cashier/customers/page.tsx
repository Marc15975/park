import { getT } from "@/lib/i18n/server";
import { ActiveButton } from "@/components/active-button";
import { ModalButton } from "@/components/modals/modal-button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/data-table";
import { listCustomers } from "@/lib/data/users";
import { setCustomerActive } from "./actions";

export default async function CustomersPage() {
  const t = await getT();
  const { users, isAdmin } = await listCustomers();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Clientes")}</h1>
        <ModalButton modal={{ type: "customer-form", canSetPassword: isAdmin }}>{t("Nuevo cliente")}</ModalButton>
      </div>
      {users.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay clientes.")}</p>
      ) : (
        <DataTable
          columns={[
            { label: "Nombre" },
            { label: "Carnet" },
            { label: "Celular" },
            { label: "Correo" },
            { label: "Estado" },
            { label: "Acciones" },
          ]}
          rows={users.map((user) => ({
            id: user.id,
            search: `${user.firstName} ${user.lastName} ${user.nationalId ?? ""} ${user.phone ?? ""} ${user.email ?? ""}`,
            cells: {
              Nombre: (
                <>
                  {user.firstName} {user.lastName}
                </>
              ),
              Carnet: user.nationalId ?? "—",
              Celular: user.phone ?? "—",
              Correo: user.email ?? "—",
              Estado: (
                <Badge variant={user.active ? "secondary" : "outline"}>
                  {user.active ? t("Activo") : t("Desactivado")}
                </Badge>
              ),
              Acciones: (
                <div className="flex gap-2">
                  <ModalButton
                    variant="outline"
                    size="sm"
                    modal={{ type: "customer-form", user, canSetPassword: isAdmin }}
                  >
                    {t("Editar")}
                  </ModalButton>
                  {isAdmin && (
                    <ActiveButton
                      active={user.active}
                      action={setCustomerActive.bind(null, user.id, !user.active)}
                    />
                  )}
                </div>
              ),
            },
          }))}
        />
      )}
    </>
  );
}
