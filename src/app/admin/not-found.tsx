import errors from "@/messages/en/errors.json";
import { ErrorView } from "@/components/shared/error-view";
import { Button } from "@/components/ui/button";

// Admin is English only; shared ErrorView (§15.3).
export default function AdminNotFound() {
  return (
    <main>
      <ErrorView
        title={errors.notFoundTitle}
        description={errors.notFoundText}
        action={<Button href="/admin">{errors.home}</Button>}
      />
    </main>
  );
}
