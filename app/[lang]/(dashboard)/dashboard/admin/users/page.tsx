import type { TextKey } from "@/lib/i18n/translate";
import { getT } from "@/lib/i18n/server";
import { ActiveButton } from "@/components/active-button";
import { ModalButton } from "@/components/modals/modal-button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/data-table";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { listStaff } from "@/lib/data/users";
import { setStaffActive } from "./actions";

export default async function UsersPage() {
  const t = await getT();
  const { users, myId } = await listStaff();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Usuarios")}</h1>
        <ModalButton modal={{ type: "staff-form", isSelf: false }}>{t("Nuevo usuario")}</ModalButton>
      </div>
      <DataTable
        columns={[
          { label: "Nombre" },
          { label: "Correo" },
          { label: "Rol", className: "capitalize" },
          { label: "Estado" },
          { label: "Acciones" },
        ]}
        rows={users.map((user) => ({
          id: user.id,
          search: `${user.firstName} ${user.lastName} ${user.email ?? ""} ${t(ROLE_LABELS[user.role] as TextKey)}`,
          cells: {
            Nombre: (
              <>
                {user.firstName} {user.lastName}
              </>
            ),
            Correo: user.email,
            Rol: t(ROLE_LABELS[user.role] as TextKey),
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
                  modal={{ type: "staff-form", user, isSelf: user.id === myId }}
                >
                  {t("Editar")}
                </ModalButton>
                {user.id !== myId && (
                  <ActiveButton
                    active={user.active}
                    action={setStaffActive.bind(null, user.id, !user.active)}
                  />
                )}
              </div>
            ),
          },
        }))}
      />
    </>
  );
}
