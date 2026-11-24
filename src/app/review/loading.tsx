import { FormCardSkeleton, PageShellSkeleton } from "@/ui/skeletons";

export default function ReviewLoading() {
  return (
    <PageShellSkeleton
      title="Write a review"
      subtitle="Thank you for taking a minute. It helps other tea lovers choose."
      label="Loading"
    >
      <FormCardSkeleton fields={4} />
    </PageShellSkeleton>
  );
}
