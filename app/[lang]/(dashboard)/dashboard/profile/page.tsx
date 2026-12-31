import { getT } from "@/lib/i18n/server";
import { ModalButton } from "@/components/modals/modal-button";
import { getProfile } from "@/lib/data/users";

export default async function ProfilePage() {
  const t = await getT();
  const user = await getProfile();
  const rows = [
    [t("Nombre"), `${user.firstName} ${user.lastName}`],
    [t("Correo"), user.email],
    [t("Carnet de identidad"), user.nationalId],
    [t("Celular"), user.phone],
    [t("Fecha de nacimiento"), user.birthDate?.split("-").reverse().join("/")],
  ];
  const { firstName, lastName, nationalId, phone, birthDate } = user;

  return (
    <>
      <h1 className="text-2xl font-semibold">{t("Mi perfil")}</h1>
      <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex gap-2">
        <ModalButton modal={{ type: "profile-form", person: { firstName, lastName, nationalId, phone, birthDate } }}>
          {t("Editar perfil")}
        </ModalButton>
        <ModalButton variant="outline" modal={{ type: "password-form" }}>
          {t("Cambiar contraseña")}
        </ModalButton>
      </div>
    </>
  );
}
