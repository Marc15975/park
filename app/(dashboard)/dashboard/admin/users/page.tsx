import { ActiveButton } from "@/components/active-button";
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
import { ROLE_LABELS } from "@/lib/auth/roles";
import { listStaff } from "@/lib/data/users";
import { setStaffActive } from "./actions";

export default async function UsersPage() {
  const { users, myId } = await listStaff();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Usuarios</h1>
        <ModalButton modal={{ type: "staff-form", isSelf: false }}>Nuevo usuario</ModalButton>
      </div>
      <Table className="mt-6">
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Correo</TableHead>
            <TableHead>Rol</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                {user.firstName} {user.lastName}
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell className="capitalize">{ROLE_LABELS[user.role]}</TableCell>
              <TableCell>
                <Badge variant={user.active ? "secondary" : "outline"}>
                  {user.active ? "Activo" : "Desactivado"}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <ModalButton variant="outline" size="sm" modal={{ type: "staff-form", user, isSelf: user.id === myId }}>
                    Editar
                  </ModalButton>
                  {user.id !== myId && (
                    <ActiveButton active={user.active} action={setStaffActive.bind(null, user.id, !user.active)} />
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
