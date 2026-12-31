import { connection } from "next/server";
import { DeleteButton } from "@/components/delete-button";
import { ModalButton } from "@/components/modals/modal-button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getShiftOptions, listShifts } from "@/lib/data/shifts";
import { formatDay, todayInLaPaz } from "@/lib/format";
import { shiftStatus } from "@/lib/validation/shift";
import { deleteShift } from "./actions";

const STATUS = { current: "Vigente", upcoming: "Próximo", finished: "Finalizado" };

export default async function OperatorsPage() {
  const [shifts, options] = await Promise.all([listShifts(), getShiftOptions()]);
  // La fecha de hoy se lee en cada petición, no al compilar.
  await connection();
  const today = todayInLaPaz();
  const ready = options.staff.length > 0 && options.services.length > 0;

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Operadores</h1>
        {ready && <ModalButton modal={{ type: "shift-form", ...options }}>Nuevo turno</ModalButton>}
      </div>
      {!ready && <p className="mt-6">Para asignar turnos hace falta al menos un servicio activo.</p>}
      {shifts.length === 0 ? (
        <p className="mt-6">Todavía no hay turnos.</p>
      ) : (
        <Table className="mt-6">
          <TableHeader>
            <TableRow>
              <TableHead>Persona</TableHead>
              <TableHead>Servicio</TableHead>
              <TableHead>Desde</TableHead>
              <TableHead>Hasta</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shifts.map((shift) => {
              const status = shiftStatus(shift.startDate, shift.endDate, today);
              return (
                <TableRow key={shift.id}>
                  <TableCell>{shift.userName}</TableCell>
                  <TableCell>{shift.serviceName}</TableCell>
                  <TableCell>{formatDay(shift.startDate)}</TableCell>
                  <TableCell>{formatDay(shift.endDate)}</TableCell>
                  <TableCell>
                    <Badge variant={status === "finished" ? "outline" : "secondary"}>{STATUS[status]}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-start gap-2">
                      <ModalButton variant="outline" size="sm" modal={{ type: "shift-form", shift, ...options }}>
                        Editar
                      </ModalButton>
                      <DeleteButton
                        title={`¿Borrar el turno de ${shift.userName} en «${shift.serviceName}»?`}
                        action={deleteShift.bind(null, shift.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </>
  );
}
