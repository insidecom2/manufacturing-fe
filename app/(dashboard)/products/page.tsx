import { ProductTable } from "@/components/dashboard/product-table";

export default function ProductsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold leading-tight tracking-[-0.05em] text-[#101322] sm:text-[29px]">Products</h1>
        <p className="mt-1 text-sm text-[#4d5a76]">Manage your catalog, stock levels, and pricing.</p>
      </div>
      <ProductTable />
    </div>
  );
}
