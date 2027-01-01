import type { AnyFormApi } from "@tanstack/react-form";

export function setFormErrors(form: AnyFormApi, errors: Record<string, string[] | undefined>) {
  for (const [fieldName, messages] of Object.entries(errors)) {
    if (!messages?.length) continue;

    if (fieldName === "body") {
      form.setErrorMap({ onSubmit: messages });
      continue;
    }

    form.setFieldMeta(fieldName, (prev) => ({
      ...prev,
      errorMap: {
        ...prev.errorMap,
        onSubmit: messages,
      },
    }));
  }
}
