import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import Link from "next/link";
import { ActiveButton } from "@/components/active-button";
import { DeleteButton } from "@/components/delete-button";
import { ModalButton } from "@/components/modals/modal-button";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/data-table";
import { listCategories } from "@/lib/data/categories";
import { listServices } from "@/lib/data/services";
import { deleteService, setServiceActive } from "./actions";

export default async function ServicesPage() {
  const t = await getT();
  const [services, allCategories] = await Promise.all([listServices(), listCategories()]);
  const categories = allCategories.map(({ id, name }) => ({ id, name }));

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{t("Servicios")}</h1>
        {categories.length > 0 && (
          <ModalButton modal={{ type: "service-form", categories }}>{t("Nuevo servicio")}</ModalButton>
        )}
      </div>

      {categories.length === 0 ? (
        <p className="mt-6">
          {t("Antes de crear servicios,")}{" "}
          <Link href="/dashboard/admin/categories" className="underline">
            {t("crea una categoría")}
          </Link>
          .
        </p>
      ) : services.length === 0 ? (
        <p className="mt-6">{t("Todavía no hay servicios.")}</p>
      ) : (
        <DataTable
          columns={[
            { label: "Imagen" },
            { label: "Nombre", className: "whitespace-normal" },
            { label: "Categoría" },
            { label: "Precio (Bs)", className: "text-right tabular-nums" },
            { label: "Estado" },
            { label: "Acciones" },
          ]}
          rows={services.map((service) => ({
            id: service.id,
            search: `${service.name} ${service.description ?? ""} ${service.categoryName}`,
            cells: {
              Imagen: (
                <>
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt=""
                      width={48}
                      height={48}
                      unoptimized
                      className="h-12 w-12 rounded-md object-cover"
                    />
                  ) : (
                    "—"
                  )}
                </>
              ),
              Nombre: (
                <>
                  <div className="font-medium">{service.name}</div>
                  <div className="text-muted-foreground">{service.description}</div>
                </>
              ),
              Categoría: service.categoryName,
              "Precio (Bs)": service.price,
              Estado: (
                <Badge variant={service.active ? "secondary" : "outline"}>
                  {service.active ? t("Activo") : t("Retirado")}
                </Badge>
              ),
              Acciones: (
                <div className="flex items-start gap-2">
                  <ModalButton
                    variant="outline"
                    size="sm"
                    modal={{ type: "service-form", service, categories }}
                  >
                    {t("Editar")}
                  </ModalButton>
                  <ActiveButton
                    active={service.active}
                    action={setServiceActive.bind(null, service.id, !service.active)}
                    labels={["Retirar", "Activar"]}
                  />
                  <DeleteButton
                    title={t("¿Borrar el servicio «{name}»?", { name: service.name })}
                    action={deleteService.bind(null, service.id)}
                  />
                </div>
              ),
            },
          }))}
        />
      )}
    </>
  );
}
