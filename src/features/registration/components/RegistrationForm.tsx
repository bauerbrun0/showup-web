import { useLingui } from "@lingui/react/macro";
import { Trans } from "@lingui/react/macro";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import type { User } from "@/api/schemas/user";

import { FieldErrors } from "@/components/FieldErrors";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { setFormErrors } from "@/lib/form";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { RegisterParams } from "../request";

import { getRegistrationValidationErrors, register } from "../request";

export function RegistrationForm() {
  const { t } = useLingui();
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      passwordConfirmation: "",
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value);
    },
  });

  const mutation = useMutation({
    mutationFn: async (params: RegisterParams) => {
      return await register(params);
    },
    onSuccess: (user: User) => {
      toast.success(t`Welcome, ${user.firstName}!`, {
        description: t`Your account has been created successfully. You can now log in with your email and password.`,
      });
      navigate({ to: "/login" });
    },
    onError: (error: Error) => {
      const validationErrors = getRegistrationValidationErrors(error);
      if (!validationErrors) {
        showUnexpectedErrorToast(error);
        return;
      }

      const passwordErrors = validationErrors.password ?? [];
      const passwordConfirmationError = passwordErrors.includes("password_confirmed");

      if (!passwordConfirmationError) {
        setFormErrors(form, validationErrors);
        return;
      }

      setFormErrors(form, {
        ...validationErrors,
        password: validationErrors.password?.filter((e) => e !== "password_confirmed"),
        passwordConfirmation: ["password_confirmed"],
      });
    },
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <Trans>Registration</Trans>
        <CardDescription>
          <Trans>Register a new user by entering your data below</Trans>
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
            <div className="flex gap-3">
              <form.Field
                name="firstName"
                children={(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor={field.name}>
                      <Trans>First name</Trans>
                    </FieldLabel>
                    <Input
                      id={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={!field.state.meta.isValid}
                    />
                    <FieldErrors field={field} />
                  </Field>
                )}
              />
              <form.Field
                name="lastName"
                children={(field) => (
                  <Field data-invalid={!field.state.meta.isValid}>
                    <FieldLabel htmlFor={field.name}>
                      <Trans>Last name</Trans>
                    </FieldLabel>
                    <Input
                      id={field.name}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={!field.state.meta.isValid}
                    />
                    <FieldErrors field={field} />
                  </Field>
                )}
              />
            </div>
            <form.Field
              name="password"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Password</Trans>
                  </FieldLabel>
                  <Input
                    id={field.name}
                    type="password"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  <FieldErrors field={field} />
                </Field>
              )}
            />
            <form.Field
              name="passwordConfirmation"
              children={(field) => (
                <Field data-invalid={!field.state.meta.isValid}>
                  <FieldLabel htmlFor={field.name}>
                    <Trans>Confirm password</Trans>
                  </FieldLabel>
                  <Input
                    id={field.name}
                    type="password"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={!field.state.meta.isValid}
                  />
                  {field.state.meta.isTouched && !field.state.meta.isValid && (
                    <FieldDescription>
                      {form.state.values.passwordConfirmation === "" ? (
                        <Trans>You must confirm your password.</Trans>
                      ) : (
                        <Trans>Passwords do not match.</Trans>
                      )}
                    </FieldDescription>
                  )}
                </Field>
              )}
            />
            <Field>
              <Button type="submit" disabled={mutation.isPending}>
                <Trans>Register</Trans>
                {mutation.isPending && <Spinner />}
              </Button>
            </Field>
            <FieldDescription className="text-center">
              <Trans>Already have an account?</Trans>{" "}
              <Link to="/login">
                <Trans>Log in</Trans>
              </Link>
            </FieldDescription>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
