import { AuthForm } from "@/components/profitly/auth-form";
import { redirectAuthenticatedUsers } from "@/lib/auth";

export default async function CreateAccountPage() {
  await redirectAuthenticatedUsers();

  return <AuthForm mode="create-account" />;
}
