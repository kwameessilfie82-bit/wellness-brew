import { Skeleton } from "@/ui/primitives/skeleton";
import { AccountPageFrame, CardSkeleton, FieldSkeleton } from "@/ui/skeletons";

const PREFS = [
  { title: "Order Updates", description: "Receive updates about your orders" },
  { title: "Promotional Emails", description: "Receive special offers and discounts" },
  { title: "Newsletter", description: "Get our weekly tea tips and news" },
];

export default function SettingsLoading() {
  return (
    <AccountPageFrame title="Settings" maxWidth="max-w-2xl" label="Loading settings">
      <div className="space-y-6">
        <CardSkeleton title="Password" description="Change your password">
          <div className="space-y-4">
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <Skeleton className="h-9 w-36" />
          </div>
        </CardSkeleton>
        <CardSkeleton title="Notifications" description="Manage your notification preferences">
          <div className="space-y-4">
            {PREFS.map((p) => (
              <div key={p.title} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{p.title}</p>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                </div>
                <Skeleton className="h-[1.15rem] w-8 rounded-full" />
              </div>
            ))}
          </div>
        </CardSkeleton>
      </div>
    </AccountPageFrame>
  );
}
