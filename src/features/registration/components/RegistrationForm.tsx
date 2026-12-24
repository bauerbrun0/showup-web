import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { RegistrationValidationErrors } from "../registrationValidationErrorSchema";

import { getRegistrationValidationErrors, register } from "../request";

export function RegistrationForm() {
  const { i18n } = useLingui();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [validationErrors, setValidationErrors] = useState<RegistrationValidationErrors>({});
  const passwordConfirmationError = useMemo(
    () => validationErrors.password?.includes("password_confirmed") ?? false,
    [validationErrors],
  );
  const onlyPasswordConfirmationError = useMemo(
    () => passwordConfirmationError && validationErrors.password?.length === 1,
    [validationErrors, passwordConfirmationError],
  );

  function clearValidationErrors() {
    setValidationErrors({});
  }

  async function onRegister() {
    clearValidationErrors();
    try {
      const user = await register({ email, firstName, lastName, password, passwordConfirmation });
      toast.success(t`Welcome, ${user.firstName}!`, {
        description: t`Your account has been created successfully. You can now log in with your email and password.`,
      });
      navigate({ to: "/login" });
    } catch (error: unknown) {
      const validationErrors = getRegistrationValidationErrors(error);
      if (validationErrors) {
        setValidationErrors(validationErrors);
        return;
      }
      showUnexpectedErrorToast(error);
    }
  }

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
            onRegister();
          }}
        >
          <FieldGroup>
            <Field data-invalid={!!validationErrors.email}>
              <FieldLabel htmlFor="email">
                <Trans>Email</Trans>
              </FieldLabel>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!validationErrors.email}
              />
              {validationErrors.email && (
                <FieldDescription>
                  {validationErrors.email.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
            </Field>
            <div className="flex gap-3">
              <Field data-invalid={!!validationErrors.firstName}>
                <FieldLabel htmlFor="firstName">
                  <Trans>First name</Trans>
                </FieldLabel>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  aria-invalid={!!validationErrors.firstName}
                />
                {validationErrors.firstName && (
                  <FieldDescription>
                    {validationErrors.firstName.map((error) => i18n.t(error)).join(" ")}
                  </FieldDescription>
                )}
              </Field>
              <Field data-invalid={!!validationErrors.lastName}>
                <FieldLabel htmlFor="lastName">
                  <Trans>Last name</Trans>
                </FieldLabel>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  aria-invalid={!!validationErrors.lastName}
                />
                {validationErrors.lastName && (
                  <FieldDescription>
                    {validationErrors.lastName.map((error) => i18n.t(error)).join(" ")}
                  </FieldDescription>
                )}
              </Field>
            </div>
            <Field data-invalid={!!validationErrors.password && !onlyPasswordConfirmationError}>
              <FieldLabel htmlFor="password">
                <Trans>Password</Trans>
              </FieldLabel>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!validationErrors.password && !onlyPasswordConfirmationError}
              />
              {validationErrors.password && !onlyPasswordConfirmationError && (
                <FieldDescription>
                  {validationErrors.password
                    .filter((error) => error !== "password_confirmed")
                    .map((error) => i18n.t(error))
                    .join(" ")}
                </FieldDescription>
              )}
            </Field>
            <Field data-invalid={passwordConfirmationError}>
              <FieldLabel htmlFor="passwordConfirmation">
                <Trans>Confirm password</Trans>
              </FieldLabel>
              <Input
                id="passwordConfirmation"
                type="password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                aria-invalid={passwordConfirmationError}
              />
              {passwordConfirmationError && (
                <FieldDescription>
                  {passwordConfirmation === "" && <Trans>You must confirm your password.</Trans>}
                  {passwordConfirmation !== "" && <Trans>Passwords do not match.</Trans>}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <Button type="submit">
                <Trans>Register</Trans>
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
