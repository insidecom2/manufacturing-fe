"use client";

import { Boxes, LoaderCircle, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useOrders } from "@/hooks/use-orders";
import { useProducts } from "@/hooks/use-products";

export function DashboardView() {
  const productsQuery = useProducts();
  const ordersQuery = useOrders();

  return (
    <section aria-label="Product and order summary" className="grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
      <SummaryCard
        label="Total Products"
        icon={Boxes}
        iconStyle="bg-[#f0eaff] text-[#6729f8]"
        count={productsQuery.data?.length}
        isPending={productsQuery.isPending}
        error={productsQuery.isError ? productsQuery.error.message : null}
        onRetry={() => void productsQuery.refetch()}
      />
      <SummaryCard
        label="Total Orders"
        icon={ShoppingBag}
        iconStyle="bg-[#e7f2ff] text-[#1677e8]"
        count={ordersQuery.data?.length}
        isPending={ordersQuery.isPending}
        error={ordersQuery.isError ? ordersQuery.error.message : null}
        onRetry={() => void ordersQuery.refetch()}
      />
    </section>
  );
}

function SummaryCard({
  label,
  icon: Icon,
  iconStyle,
  count,
  isPending,
  error,
  onRetry,
}: {
  label: string;
  icon: typeof Boxes;
  iconStyle: string;
  count: number | undefined;
  isPending: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  return (
    <article className="rounded-2xl border border-[#e8ebf2] bg-white p-5 shadow-[0_3px_12px_rgba(28,35,58,0.045)] sm:p-6">
          <div className="flex items-start justify-between">
            <span className={`grid size-11 place-items-center rounded-xl ${iconStyle}`}>
              <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            {isPending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-[#642bfa]" /> : null}
          </div>
          <p className="mt-5 text-sm font-medium text-[#4d5a76]">{label}</p>
          <p className="mt-1 text-[32px] font-bold leading-none tracking-[-0.05em] text-[#101322]">
            {isPending ? "—" : error ? "—" : (count ?? 0).toLocaleString("en-US")}
          </p>
          {error ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <p role="alert" className="text-xs text-[#b42332]">{error}</p>
              <Button variant="outline" size="xs" onClick={onRetry}>Retry</Button>
            </div>
          ) : (
            <p className="mt-2 text-xs text-[#69758d]">Live count from your workspace</p>
          )}
    </article>
  );
}
