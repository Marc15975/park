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
import { listCustomers } from "@/lib/data/users";
import { setCustomerActive } from "./actions";

export default async function CustomersPage() {
  const { users, isAdmin } = await listCustomers();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Clientes</h1>
        <ModalButton modal={{ type: "customer-form", canSetPassword: isAdmin }}>Nuevo cliente</ModalButton>
      </div>
      {users.length === 0 ? (
        <p className="mt-6">Todavía no hay clientes.</p>
      ) : (
        <Table className="mt-6">
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Carnet</TableHead>
              <TableHead>Celular</TableHead>
              <TableHead>Correo</TableHead>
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
                <TableCell>{user.nationalId ?? "—"}</TableCell>
                <TableCell>{user.phone ?? "—"}</TableCell>
                <TableCell>{user.email ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant={user.active ? "secondary" : "outline"}>
                    {user.active ? "Activo" : "Desactivado"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <ModalButton variant="outline" size="sm" modal={{ type: "customer-form", user, canSetPassword: isAdmin }}>
                      Editar
                    </ModalButton>
                    {isAdmin && (
                      <ActiveButton active={user.active} action={setCustomerActive.bind(null, user.id, !user.active)} />
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  );
}
