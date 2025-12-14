import { parseSubmission, report, useForm } from "@conform-to/react/future";
import { coerceFormValue, formatResult } from "@conform-to/zod/v4/future";
import { data, Form, href, redirect, useSearchParams } from "react-router";
import { safeRedirect } from "remix-utils/safe-redirect";
import * as z from "zod";
import AuthLayout from "~/components/auth-layout";
import { GeneralErrorBoundary } from "~/components/error-boundary";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  Input,
} from "~/components/form";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { auth, requireAnonymous } from "~/utils/auth.server";
import { useIsPending } from "~/utils/misc";
import type { Route } from "./+types/login";

const SignupSchema = coerceFormValue(
  z.object({
    email: z.email("Please enter a valid email address."),
    redirectTo: z.string().optional(),
  })
);

export async function loader({ request }: Route.LoaderArgs) {
  await requireAnonymous(request);
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  await requireAnonymous(request);
  const formData = await request.formData();
  const submission = parseSubmission(formData);
  const result = z.safeParse(SignupSchema, submission.payload);

  if (!result.success) {
    return data(
      {
        result: report(submission, {
          error: formatResult(result),
        }),
      },
      { status: 400 }
    );
  }

  const { email, redirectTo } = result.data;

  const response = await auth.api.signInMagicLink({
    body: {
      email: email,
      callbackURL: safeRedirect(redirectTo),
    },
    headers: request.headers,
    asResponse: true,
  });

  if (!response.ok) {
    throw new Error("Failed to send magic link email.");
  }

  throw redirect(href("/check-your-mail"));
}

export default function LoginRoute({ actionData }: Route.ComponentProps) {
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");
  const isPending = useIsPending();
  const { form, fields } = useForm({
    lastResult: actionData?.result,
    defaultValue: { redirectTo },
    schema: SignupSchema,
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  return (
    <AuthLayout>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in to your account</CardTitle>
          <CardDescription>
            Enter your email address below to receive a login link.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form method="POST" {...form.props}>
            <FieldGroup>
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor={fields.email.id}>Email</FieldLabel>
                    <Input {...fields.email.inputProps} />
                    {fields.email.errors?.filter(Boolean).map((error) => (
                      <FieldError key={error} {...fields.email.errorProps}>
                        {error}
                      </FieldError>
                    ))}
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field>
                <Button type="submit" disabled={isPending}>
                  Request Magic Link
                </Button>
              </Field>
            </FieldGroup>
            <input {...fields.redirectTo.inputProps} type="hidden" />
          </Form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}

export function ErrorBoundary() {
  return <GeneralErrorBoundary />;
}
