"use client";

import { FormActions } from "@/components/modals/form-actions";
import { useModalAction } from "@/components/modals/use-modal-action";
import { PersonFields, type Person } from "@/components/person-fields";
import { FieldGroup } from "@/components/ui/field";
import { saveProfile } from "./actions";

export function ProfileForm({ person }: { person: Person }) {
  const [state, action, pending] = useModalAction(saveProfile);
  return (
    <form action={action}>
      <FieldGroup>
        <PersonFields person={person} state={state} />
        <FormActions pending={pending} />
      </FieldGroup>
    </form>
  );
}
