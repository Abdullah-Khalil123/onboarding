"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { signIn, type SignInState } from "../actions";

const INITIAL_STATE: SignInState = { error: null, email: "" };

export function LoginForm() {
  const [{ error, email }, formAction, isPending] = useActionState(
    signIn,
    INITIAL_STATE,
  );

  return (
    <form action={formAction}>
      <FieldSet
        disabled={isPending}
        aria-describedby={error ? "login-error" : undefined}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              defaultValue={email}
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </Field>
          {error && <FieldError id="login-error">{error}</FieldError>}
          <Button type="submit" size="lg">
            {isPending && <Loader2 aria-hidden className="animate-spin" />}
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
