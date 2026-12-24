import { t } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { getCsrfCookie } from "@/api/requests";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { fetchAndStoreAuthenticatedUser } from "@/features/getAuthenticatedUser/fetchAndStoreUser";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { LoginValidationErrors } from "../loginValidationErrorSchema";

import { getLoginValidationErrors, isWrongCredentialsError, login } from "../request";

export function LoginForm() {
  const { i18n } = useLingui();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [validationErrors, setValidationErrors] = useState<LoginValidationErrors>({});
  const [credentialsWrong, setCredentialsWrong] = useState(false);

  function clearValidationErrors() {
    setValidationErrors({});
    setCredentialsWrong(false);
  }

  async function onLogin() {
    clearValidationErrors();
    try {
      await getCsrfCookie();
      await login(email, password);
      const user = await fetchAndStoreAuthenticatedUser();
      toast.success(t`Welcome back, ${user.firstName}!`);
      navigate({ to: "/" });
    } catch (error: unknown) {
      if (isWrongCredentialsError(error)) {
        setCredentialsWrong(true);
        return;
      }

      const validationErrors = getLoginValidationErrors(error);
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
            onLogin();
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
            <Field data-invalid={!!validationErrors.password || credentialsWrong}>
              <FieldLabel htmlFor="password">
                <Trans>Password</Trans>
              </FieldLabel>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!validationErrors.password || credentialsWrong}
              />
              {validationErrors.password && (
                <FieldDescription>
                  {validationErrors.password.map((error) => i18n.t(error)).join(" ")}
                </FieldDescription>
              )}
              {credentialsWrong && (
                <FieldDescription>
                  <Trans>Wrong credentials.</Trans>
                </FieldDescription>
              )}
            </Field>
            <Field>
              <Button type="submit">
                <Trans>Log in</Trans>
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
