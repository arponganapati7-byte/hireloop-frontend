
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create Your Account",
  description:
    "Join HireLoop as a job seeker or employer and start your journey.",
};

export default async function RegisterPage({ searchParams }) {
  const params = await searchParams;

  const requestedRole = params?.role;

  const initialRole =
    requestedRole === "employer" ? "employer" : "job-seeker";

  return <RegisterForm initialRole={initialRole} />;
}
