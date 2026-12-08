
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your HireLoop account.",
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;

  const requestedRole = params?.role;

  const role =
    requestedRole === "employer" ? "employer" : "job-seeker";

  return <LoginForm role={role} />;
}