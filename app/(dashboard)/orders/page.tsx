import { OrdersTable } from "@/components/dashboard/orders-table";

export default function OrdersPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.05em] text-[#101322] sm:text-[29px]">Orders</h1>
        <p className="mt-1 text-sm text-[#4d5a76]">Review and track recent customer orders.</p>
      </div>
      <OrdersTable />
    </div>
  );
}
