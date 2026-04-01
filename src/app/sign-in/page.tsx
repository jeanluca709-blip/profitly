import { redirectAuthenticatedUsers } from "@/lib/auth";
import { AuthForm } from "@/components/profitly/auth-form";

export default async function SignInPage() {
  await redirectAuthenticatedUsers();

  return <AuthForm mode="sign-in" />;
}
