import { Footer } from "@/ui/footer";
import { Navigation } from "@/ui/navigation";

import { OrderFormSkeleton } from "./order-form-skeleton";

export default function OrderLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <div className="flex-1">
        <OrderFormSkeleton />
      </div>
      <Footer />
    </div>
  );
}
