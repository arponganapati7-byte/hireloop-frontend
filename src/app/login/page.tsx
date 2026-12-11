import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your HireLoop account.",
};

type LoginPageProps = {
  searchParams: Promise<{
    role?: string | string[];
  }>;
};

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const params = await searchParams;

  const role = params.role === "employer" ? "employer" : "job-seeker";

  return <LoginForm role={role} />;
}