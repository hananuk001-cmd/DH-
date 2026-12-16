import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function StorefrontLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <Container className="py-16 lg:py-24">
        <Skeleton className="h-2.5 w-40" />
        <div className="mt-8 space-y-4">
          <Skeleton className="h-16 w-4/5 max-w-3xl sm:h-24" />
          <Skeleton className="h-16 w-3/5 max-w-2xl sm:h-24" />
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="hidden aspect-[4/5] w-full sm:block" />
        </div>
      </Container>
    </div>
  );
}
