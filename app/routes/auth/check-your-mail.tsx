import { CheckCircle, Mail } from "lucide-react";
import AuthLayout from "~/components/auth-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { requireAnonymous } from "~/utils/auth.server";
import type { Route } from "./+types/check-your-mail";

export async function loader({ request }: Route.LoaderArgs) {
  await requireAnonymous(request);
  return null;
}

export default function CheckYourMailRoute() {
  return (
    <AuthLayout>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
            <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle className="text-xl font-semibold">
            Account successfully created!
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            You'll find the login link in your inbox.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start space-x-3 rounded-lg border border-border bg-muted/50 p-4">
            <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-sm font-medium">
                Confirm your email address
              </p>
              <p className="text-sm text-muted-foreground">
                We've sent you a magic login link. Open your email and click
                the link to sign in.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
