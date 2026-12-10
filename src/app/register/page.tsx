import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create Your Account",
  description:
    "Join HireLoop as a job seeker or employer and start your journey.",
};

type RegisterPageProps = {
  searchParams: Promise<{
    role?: string | string[];
  }>;
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;

  const initialRole =
    params.role === "employer" ? "employer" : "job-seeker";

  return <RegisterForm initialRole={initialRole} />;
}