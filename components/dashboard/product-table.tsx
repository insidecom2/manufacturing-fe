"use client";

import { useMemo, useState } from "react";
import {
  Boxes,
  CalendarClock,
  LayoutGrid,
  List,
  LoaderCircle,
  Package,
  Plus,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/hooks/use-products";
import type { ProductResponse } from "@/lib/products";

import { CreateProductDialog } from "./create-product-dialog";

const noProducts: ProductResponse[] = [];

export function ProductTable() {
  const productsQuery = useProducts();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [view, setView] = useState<"list" | "grid">("list");
  const [createOpen, setCreateOpen] = useState(false);
  const products = productsQuery.data ?? noProducts;

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.product_name.toLowerCase().includes(normalizedSearch) ||
        (product.description ?? "").toLowerCase().includes(normalizedSearch);
      const matchesStatus = status === "All Status" || product.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [products, search, status]);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e8ebf2] bg-white shadow-[0_3px_12px_rgba(28,35,58,0.045)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f5] px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f1edff] text-[#5426e8]">
            <Boxes aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="text-[17px] font-bold tracking-[-0.035em] text-[#111522]">Product List</h2>
            <p className="text-xs text-[#4e5a75]">Manage product details, workflows, and materials.</p>
          </div>
        </div>
        <Button
          className="h-9 gap-2 rounded-lg bg-[#642bfa] px-3.5 text-xs font-semibold text-white"
          onClick={() => setCreateOpen(true)}
        >
          <Plus aria-hidden="true" className="size-4" /> Add Product
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 px-4 py-3 sm:px-5">
        <div className="relative min-w-[190px] flex-1 sm:max-w-[340px]">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#596681]" />
          <Input
            aria-label="Search products"
            placeholder="Search product name or description..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-[35px] rounded-lg border-[#e0e4ed] pl-9 text-xs placeholder:text-[#65708a]"
          />
        </div>
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-[35px] rounded-lg border border-[#e0e4ed] bg-white px-3 text-xs text-[#222b40] outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40"
        >
          <option>All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
        <div className="ml-auto flex rounded-lg border border-[#e0e4ed] p-0.5">
          <Button
            variant={view === "list" ? "secondary" : "ghost"}
            size="icon-sm"
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={view === "list" ? "bg-[#f0eaff] text-[#642bfa]" : "text-[#4e5a75]"}
          >
            <List aria-hidden="true" className="size-4" />
          </Button>
          <Button
            variant={view === "grid" ? "secondary" : "ghost"}
            size="icon-sm"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={view === "grid" ? "bg-[#f0eaff] text-[#642bfa]" : "text-[#4e5a75]"}
          >
            <LayoutGrid aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      {productsQuery.isPending ? (
        <div className="flex min-h-48 items-center justify-center gap-2 text-sm text-[#64708a]" role="status">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-[#642bfa]" />
          Loading products...
        </div>
      ) : productsQuery.isError ? (
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 px-5 text-center">
          <p role="alert" className="text-sm text-[#b42332]">{productsQuery.error.message || "Unable to load products."}</p>
          <Button variant="outline" size="sm" onClick={() => void productsQuery.refetch()}>Try again</Button>
        </div>
      ) : view === "list" ? (
        <div className="overflow-x-auto px-1 pb-2 sm:px-2">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#f7f8fa] text-[11px] font-semibold text-[#35415b]">
                <th className="px-4 py-2.5">Product</th>
                <th className="px-3 py-2.5">Product ID</th>
                <th className="px-3 py-2.5">Materials</th>
                <th className="px-3 py-2.5">Workflows</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => <ProductRow key={product.id} product={product} />)}
            </tbody>
          </table>
          {filteredProducts.length === 0 ? <EmptyProducts hasProducts={products.length > 0} /> : null}
        </div>
      ) : (
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => <ProductGridCard key={product.id} product={product} />)}
          {filteredProducts.length === 0 ? <EmptyProducts hasProducts={products.length > 0} /> : null}
        </div>
      )}

      {!productsQuery.isPending && !productsQuery.isError ? (
        <div className="flex items-center justify-between border-t border-[#edf0f5] px-5 py-3 text-xs text-[#66718a]">
          <span>Showing {filteredProducts.length} of {products.length} products</span>
          <span>Page 1 of 1</span>
        </div>
      ) : null}

      {createOpen ? <CreateProductDialog onClose={() => setCreateOpen(false)} /> : null}
    </section>
  );
}

function ProductRow({ product }: { product: ProductResponse }) {
  return (
    <tr className="border-b border-[#edf0f5] last:border-0 hover:bg-[#fcfcfe]">
      <td className="px-4 py-2.5">
        <div className="flex min-w-[220px] items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3f5f9] text-[#25334f]">
            <Package aria-hidden="true" className="size-[17px]" />
          </span>
          <span>
            <span className="block font-semibold text-[#111522]">{product.product_name}</span>
            <span className="mt-0.5 block max-w-[260px] truncate text-[10px] text-[#68738a]">{product.description || "No description"}</span>
          </span>
        </div>
      </td>
      <td className="px-3 py-2.5 font-medium text-[#3e4a64]">{product.id}</td>
      <td className="px-3 py-2.5 font-medium text-[#25304a]">{product.materials.length}</td>
      <td className="px-3 py-2.5 font-medium text-[#25304a]">{product.workflows.length}</td>
      <td className="px-3 py-2.5"><StatusBadge status={product.status} /></td>
      <td className="px-3 py-2.5 text-[#46536e]">{formatDate(product.updated_at)}</td>
    </tr>
  );
}

function ProductGridCard({ product }: { product: ProductResponse }) {
  return (
    <article className="rounded-xl border border-[#e9ecf3] p-4">
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-xl bg-[#f2f4f8] text-[#273550]">
          <Package aria-hidden="true" className="size-5" />
        </span>
        <StatusBadge status={product.status} />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-[#151a28]">{product.product_name}</h3>
      <p className="mt-1 line-clamp-2 min-h-8 text-xs text-[#68738a]">{product.description || "No description"}</p>
      <p className="mt-3 break-all text-[10px] text-[#7b859a]">{product.id}</p>
      <div className="mt-4 flex items-center gap-4 border-t border-[#edf0f5] pt-3 text-xs text-[#596681]">
        <span>{product.materials.length} materials</span>
        <span>{product.workflows.length} workflows</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#68738a]">
        <CalendarClock aria-hidden="true" className="size-3.5" /> Updated {formatDate(product.updated_at)}
      </p>
    </article>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isActive = status === "ACTIVE";
  return (
    <span className={`inline-flex rounded-md px-2 py-1 text-[10px] font-semibold ${isActive ? "bg-[#d9fbe5] text-[#138041]" : "bg-[#f0f2f6] text-[#515c73]"}`}>
      {status === "ACTIVE" ? "Active" : status === "INACTIVE" ? "Inactive" : status}
    </span>
  );
}

function EmptyProducts({ hasProducts }: { hasProducts: boolean }) {
  return (
    <p className="px-5 py-10 text-center text-sm text-[#69758d]">
      {hasProducts ? "No products match these filters." : "No products are available yet."}
    </p>
  );
}

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}
