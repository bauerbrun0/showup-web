import { useLingui } from "@lingui/react/macro";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { fetchAndStoreAuthenticatedUser } from "@/features/getAuthenticatedUser/fetchAndStoreUser";
import { showUnexpectedErrorToast } from "@/lib/toast";

import type { LoginValidationErrors } from "../schema";

import { getLoginValidationErrors, isWrongCredentialsError, login } from "../request";

export function LoginForm() {
  const { i18n, t } = useLingui();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [validationErrors, setValidationErrors] = useState<LoginValidationErrors>({});
  const [credentialsWrong, setCredentialsWrong] = useState(false);

  const mutation = useMutation({
    mutationFn: async () => {
      clearValidationErrors();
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
        setValidationErrors(validationErrors);
        return;
      }

      showUnexpectedErrorToast(error);
    },
  });

  function clearValidationErrors() {
    setValidationErrors({});
    setCredentialsWrong(false);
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
            mutation.mutate();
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
