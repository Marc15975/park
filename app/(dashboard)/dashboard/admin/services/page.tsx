import Image from "next/image";
import Link from "next/link";
import { ActiveButton } from "@/components/active-button";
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
import { listCategories } from "@/lib/data/categories";
import { listServices } from "@/lib/data/services";
import { deleteService, setServiceActive } from "./actions";

export default async function ServicesPage() {
  const [services, allCategories] = await Promise.all([listServices(), listCategories()]);
  const categories = allCategories.map(({ id, name }) => ({ id, name }));

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Servicios</h1>
        {categories.length > 0 && (
          <ModalButton modal={{ type: "service-form", categories }}>Nuevo servicio</ModalButton>
        )}
      </div>

      {categories.length === 0 ? (
        <p className="mt-6">
          Antes de crear servicios,{" "}
          <Link href="/dashboard/admin/categories" className="underline">
            crea una categoría
          </Link>
          .
        </p>
      ) : services.length === 0 ? (
        <p className="mt-6">Todavía no hay servicios.</p>
      ) : (
        <Table className="mt-6">
          <TableHeader>
            <TableRow>
              <TableHead>Imagen</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead className="text-right">Precio (Bs)</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => (
              <TableRow key={service.id}>
                <TableCell>
                  {service.image ? (
                    <Image src={service.image} alt="" width={48} height={48} unoptimized className="h-12 w-12 rounded-md object-cover" />
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell className="whitespace-normal">
                  <div className="font-medium">{service.name}</div>
                  <div className="text-muted-foreground">{service.description}</div>
                </TableCell>
                <TableCell>{service.categoryName}</TableCell>
                <TableCell className="text-right tabular-nums">{service.price}</TableCell>
                <TableCell>
                  <Badge variant={service.active ? "secondary" : "outline"}>
                    {service.active ? "Activo" : "Retirado"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-start gap-2">
                    <ModalButton variant="outline" size="sm" modal={{ type: "service-form", service, categories }}>
                      Editar
                    </ModalButton>
                    <ActiveButton
                      active={service.active}
                      action={setServiceActive.bind(null, service.id, !service.active)}
                      labels={["Retirar", "Activar"]}
                    />
                    <DeleteButton
                      title={`¿Borrar el servicio «${service.name}»?`}
                      action={deleteService.bind(null, service.id)}
                    />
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
