import { redirect } from "next/navigation";

export default function EmployerProfileRedirect() {
  redirect("/dashboard/employer/company");
}
