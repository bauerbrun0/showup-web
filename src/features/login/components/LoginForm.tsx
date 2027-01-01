import { useLingui } from "@lingui/react/macro";
import { Trans } from "@lingui/react/macro";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { FieldErrors } from "@/components/FieldErrors";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { fetchAndStoreAuthenticatedUser } from "@/features/getAuthenticatedUser/fetchAndStoreUser";
import { setFormErrors } from "@/lib/form";
import { showUnexpectedErrorToast } from "@/lib/toast";

import { getLoginValidationErrors, isWrongCredentialsError, login } from "../request";

export function LoginForm() {
  const { t } = useLingui();
  const navigate = useNavigate();

  const [credentialsWrong, setCredentialsWrong] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value);
    },
  });

  const mutation = useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      await login(email, password);
    },
    onSuccess: async () => {
      const user = await fetchAndStoreAuthenticatedUser();
      toast.success(t`Welcome back, ${user.firstName}!`);
      navigate({ to: "/" });
    },
    onError: (error: Error) => {
      if (isWrongCredentialsError(error)) {
        setCredentialsWrong(true);
        return;
      }

      const validationErrors = getLoginValidationErrors(error);
      if (validationErrors) {
        setFormErrors(form, validationErrors);
        return;
      }

      showUnexpectedErrorToast(error);
    },
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <Trans>Log in</Trans>
        <CardDescription>
          <Trans>Enter your email and password below to login to your account</Trans>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field
              name="email"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Email</Trans>
                  </FieldLabel>
                  <Input
                    id={field.name}
                    type="email"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  <FieldErrors field={field} />
                </Field>
              )}
            />
            <form.Field
              name="password"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid || credentialsWrong}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Password</Trans>
                  </FieldLabel>
                  <Input
                    id={field.name}
                    type="password"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid || credentialsWrong}
                  />
                  <FieldErrors field={field} />
                  {credentialsWrong && (
                    <FieldDescription>
                      <Trans>Wrong credentials.</Trans>
                    </FieldDescription>
                  )}
                </Field>
              )}
            />
            <Field>
              <Button type="submit" disabled={mutation.isPending}>
                <Trans>Log in</Trans>
                {mutation.isPending && <Spinner />}
              </Button>
              <FieldDescription className="text-center">
                <Trans>Don't have an account?</Trans>{" "}
                <Link to="/register">
                  <Trans>Register here</Trans>
                </Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
