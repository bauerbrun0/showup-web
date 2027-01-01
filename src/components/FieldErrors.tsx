import type { AnyFieldApi } from "@tanstack/react-form";

import { useLingui } from "@lingui/react/macro";

import { FieldDescription } from "./ui/field";

export function FieldErrors({ field }: { field: AnyFieldApi }) {
  const { i18n } = useLingui();
  return (
    <>
      {field.state.meta.isTouched && !field.state.meta.isValid ? (
        <FieldDescription>
          {field.state.meta.errors.map((error) => i18n.t(error)).join(" ")}
        </FieldDescription>
      ) : null}
    </>
  );
}
