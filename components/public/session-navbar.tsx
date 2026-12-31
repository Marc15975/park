import { PublicNavbar } from "@/components/public/public-navbar";
import { getCurrentUser } from "@/lib/auth/dal";

export async function SessionNavbar({ logout }: { logout: () => Promise<void> }) {
  const user = await getCurrentUser();
  return <PublicNavbar signedIn={Boolean(user)} logout={logout} />;
}
