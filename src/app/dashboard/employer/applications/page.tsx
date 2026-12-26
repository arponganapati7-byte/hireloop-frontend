import { redirect } from "next/navigation";

export default function EmployerApplicationsRedirect() {
  redirect("/dashboard/employer/applicants");
}
