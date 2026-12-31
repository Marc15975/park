"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { useModalStore, type ServiceModal } from "@/lib/stores/modal-store";
import type { FormState } from "@/lib/validation/form-state";
import { MAX_IMAGE_BYTES } from "@/lib/validation/image";
import { saveService } from "./actions";

export function ServiceForm({ service, categories }: Omit<ServiceModal, "type">) {
  const closeModal = useModalStore((store) => store.closeModal);
  const [imageError, setImageError] = useState<string>();
  const [state, action, pending] = useActionState(async (previous: FormState, form: FormData) => {
    const { version } = useModalStore.getState();
    const result = await saveService(service?.id ?? null, previous, form);
    if (result.ok) closeModal(version);
    return result;
  }, {});

  const value = (field: "name" | "description" | "price") =>
    state.values?.[field] ?? service?.[field] ?? "";
  const imageMessage = imageError ?? state.errors?.image?.[0];

  return (
    <form action={action}>
      <FieldGroup>
        {state.message && <FieldError>{state.message}</FieldError>}
        <FormField label="Nombre" name="name" required maxLength={60} defaultValue={value("name")} errors={state.errors?.name} />
        <FormField label="Descripción (opcional)" name="description" maxLength={200} defaultValue={value("description")} errors={state.errors?.description} />
        <FormField label="Precio (Bs)" name="price" inputMode="decimal" required defaultValue={value("price")} errors={state.errors?.price} />

        <Field data-invalid={state.errors?.categoryId ? true : undefined}>
          <FieldLabel htmlFor="categoryId">Categoría</FieldLabel>
          {/* La clave evita que el navegador restablezca la elección tras un error. */}
          <NativeSelect
            key={state.values?.categoryId}
            id="categoryId"
            name="categoryId"
            className="w-full"
            required
            defaultValue={state.values?.categoryId ?? service?.categoryId ?? ""}
          >
            <NativeSelectOption value="" disabled>
              Elige una categoría
            </NativeSelectOption>
            {categories.map((category) => (
              <NativeSelectOption key={category.id} value={category.id}>
                {category.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          {state.errors?.categoryId && <FieldError>{state.errors.categoryId[0]}</FieldError>}
        </Field>

        <Field data-invalid={imageMessage ? true : undefined}>
          <FieldLabel htmlFor="image">Imagen (opcional)</FieldLabel>
          {service?.image && (
            <Image src={service.image} alt="Imagen actual" width={96} height={96} unoptimized className="h-24 w-24! rounded-md object-cover" />
          )}
          <input
            id="image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="text-sm file:mr-3 file:rounded-md file:border file:bg-secondary file:px-3 file:py-1 file:text-secondary-foreground"
            onChange={(event) => {
              const tooBig = (event.target.files?.[0]?.size ?? 0) > MAX_IMAGE_BYTES;
              // Se descarta aquí para no enviar una petición que el servidor rechazaría entera.
              if (tooBig) event.target.value = "";
              setImageError(tooBig ? "La imagen no puede pasar de 2 MB" : undefined);
            }}
          />
          <FieldDescription>JPG, PNG o WEBP, hasta 2 MB.</FieldDescription>
          {imageMessage && <FieldError>{imageMessage}</FieldError>}
          {service?.image && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="removeImage" /> Quitar la imagen actual
            </label>
          )}
        </Field>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => closeModal()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Guardando…" : "Guardar"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
