import { getT } from "@/lib/i18n/server";
import { connection } from "next/server";
import { DeleteButton } from "@/components/delete-button";
import { ModalButton } from "@/components/modals/modal-button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/data-table";
import { getShiftOptions, listShifts } from "@/lib/data/shifts";
import { formatDay, todayInLaPaz } from "@/lib/format";
import { shiftStatus } from "@/lib/validation/shift";
import { deleteShift } from "./actions";

const STATUS = { current: "Vigente", upcoming: "Próximo", finished: "Finalizado" } as const;

export default async function OperatorsPage() {
  const t = await getT();
  const [shifts, options] = await Promise.all([listShifts(), getShiftOptions()]);
  // La fecha de hoy se lee en cada petición, no al compilar.
  await connection();
  const today = todayInLaPaz();
  const ready = options.staff.length > 0 && options.services.length > 0;

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Operadores")}</h1>
        {ready && <ModalButton modal={{ type: "shift-form", ...options }}>{t("Nuevo turno")}</ModalButton>}
      </div>
      {!ready && <p className="mt-6">{t("Para asignar turnos hace falta al menos un servicio activo.")}</p>}
      {shifts.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay turnos.")}</p>
      ) : (
        <DataTable
          columns={[
            { label: "Persona" },
            { label: "Servicio" },
            { label: "Desde" },
            { label: "Hasta" },
            { label: "Estado" },
            { label: "Acciones" },
          ]}
          rows={shifts.map((shift) => {
            const status = shiftStatus(shift.startDate, shift.endDate, today);
            return {
              id: shift.id,
              search: `${shift.userName} ${shift.serviceName}`,
              cells: {
                Persona: shift.userName,
                Servicio: shift.serviceName,
                Desde: formatDay(shift.startDate),
                Hasta: formatDay(shift.endDate),
                Estado: (
                  <Badge variant={status === "finished" ? "outline" : "secondary"}>{t(STATUS[status])}</Badge>
                ),
                Acciones: (
                  <div className="flex items-start gap-2">
                    <ModalButton
                      variant="outline"
                      size="sm"
                      modal={{ type: "shift-form", shift, ...options }}
                    >
                      {t("Editar")}
                    </ModalButton>
                    <DeleteButton
                      title={t("¿Borrar el turno de {person} en «{service}»?", { person: shift.userName, service: shift.serviceName })}
                      action={deleteShift.bind(null, shift.id)}
                    />
                  </div>
                ),
              },
            };
          })}
        />
      )}
    </>
  );
}
