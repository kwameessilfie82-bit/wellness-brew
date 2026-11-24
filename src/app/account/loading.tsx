import { Skeleton } from "@/ui/primitives/skeleton";
import { AccountPageFrame, CardSkeleton } from "@/ui/skeletons";

const SECTIONS = [
  { title: "Orders", description: "View your order history and delivery status" },
  { title: "Profile", description: "Manage your personal information and addresses" },
  { title: "Wishlist", description: "Save your favorite teas for later" },
  { title: "Settings", description: "Update your preferences and password" },
];

export default function AccountLoading() {
  return (
    <AccountPageFrame title="My Account" back={false} label="Loading your account">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SECTIONS.map((s) => (
          <CardSkeleton key={s.title} className="h-full">
            <div className="mb-2 flex items-center gap-3">
              <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
              <div className="leading-none font-semibold">{s.title}</div>
            </div>
            <div className="text-sm text-muted-foreground">{s.description}</div>
          </CardSkeleton>
        ))}
      </div>
      <CardSkeleton className="mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="mb-1 font-semibold">Sign Out</h3>
            <p className="text-sm text-muted-foreground">Log out of your account</p>
          </div>
          <Skeleton className="h-9 w-28" />
        </div>
      </CardSkeleton>
    </AccountPageFrame>
  );
}
