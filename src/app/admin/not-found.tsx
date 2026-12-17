import { AdminNotFoundView } from "@/components/pages/admin-errors";

// Admin is English only; the same view as the proxy's 404 page (§15.3).
export default function AdminNotFound() {
  return <AdminNotFoundView />;
}
