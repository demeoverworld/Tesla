import { redirect } from "next/navigation";

export default function LoginRedirectPage() {
  redirect("/ka/auth/login");
}
