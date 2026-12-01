"use client";

import { type FormEvent, useMemo, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateOrder } from "@/hooks/use-orders";
import { useProducts } from "@/hooks/use-products";
import type { ProductResponse } from "@/lib/products";

export function CreateOrderDialog({ onClose }: { onClose: () => void }) {
  const productsQuery = useProducts();
  const createOrderMutation = useCreateOrder();
  const [productId, setProductId] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [quantity, setQuantity] = useState("");

  const orderableProducts = useMemo(
    () => (productsQuery.data ?? []).filter(isOrderable),
    [productsQuery.data],
  );

  const trimmedOrderNumber = orderNumber.trim();
  const parsedQuantity = Number(quantity);
  const canSubmit =
    productId.length > 0 &&
    trimmedOrderNumber.length > 0 &&
    trimmedOrderNumber.length <= 20 &&
    Number.isFinite(parsedQuantity) &&
    parsedQuantity > 0 &&
    parsedQuantity <= 99_999_999.99 &&
    orderableProducts.length > 0 &&
    !createOrderMutation.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;

    createOrderMutation.mutate(
      {
        product_id: productId,
        order_number: trimmedOrderNumber,
        order_quantity: parsedQuantity,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[#172033]/45 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-order-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#642bfa]">New production order</p>
            <h2 id="create-order-title" className="mt-1 text-lg font-bold text-[#111522]">
              Create order
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close create order dialog"
            disabled={createOrderMutation.isPending}
            onClick={onClose}
          >
            <X className="size-4" />
          </Button>
        </div>

        {productsQuery.isPending ? (
          <div role="status" className="mt-5 flex items-center gap-2 text-sm text-[#64708a]">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-[#642bfa]" />
            Loading products...
          </div>
        ) : productsQuery.isError ? (
          <div className="mt-5 space-y-3">
            <p role="alert" className="text-sm text-[#b42332]">
              {productsQuery.error.message || "Unable to load products."}
            </p>
            <Button variant="outline" size="sm" onClick={() => void productsQuery.refetch()}>
              Try again
            </Button>
          </div>
        ) : (
          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label htmlFor="order-product" className="block text-xs font-semibold text-[#35415b]">
                Product
              </label>
              <select
                id="order-product"
                value={productId}
                onChange={(event) => setProductId(event.target.value)}
                disabled={orderableProducts.length === 0 || createOrderMutation.isPending}
                className="h-[38px] w-full rounded-lg border border-[#e0e4ed] bg-white px-3 text-sm text-[#222b40] outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="">Select a product</option>
                {orderableProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.product_name}
                  </option>
                ))}
              </select>
              {orderableProducts.length === 0 ? (
                <p className="text-xs text-[#69758d]">
                  No active products have a configured workflow output yet.
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="order-number" className="block text-xs font-semibold text-[#35415b]">
                Order number
              </label>
              <Input
                id="order-number"
                value={orderNumber}
                onChange={(event) => setOrderNumber(event.target.value)}
                maxLength={20}
                disabled={createOrderMutation.isPending}
                placeholder="ORD-10825"
                className="h-[38px] rounded-lg border-[#e0e4ed] text-sm"
              />
              <p className="text-xs text-[#69758d]">Up to 20 characters.</p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="order-quantity" className="block text-xs font-semibold text-[#35415b]">
                Quantity
              </label>
              <Input
                id="order-quantity"
                type="number"
                min="0"
                max="99999999.99"
                step="any"
                inputMode="decimal"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                disabled={createOrderMutation.isPending}
                placeholder="100"
                className="h-[38px] rounded-lg border-[#e0e4ed] text-sm"
              />
              <p className="text-xs text-[#69758d]">Must be greater than 0.</p>
            </div>

            {createOrderMutation.isError ? (
              <p role="alert" className="text-sm text-[#b42332]">
                {createOrderMutation.error.message || "Unable to create the order."}
              </p>
            ) : null}

            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={createOrderMutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!canSubmit}
                className="gap-2 bg-[#642bfa] text-white hover:bg-[#5421e5]"
              >
                {createOrderMutation.isPending ? (
                  <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                ) : null}
                {createOrderMutation.isPending ? "Creating..." : "Create order"}
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function isOrderable(product: ProductResponse) {
  if (product.status !== "ACTIVE" || product.workflows.length === 0) return false;

  return product.workflows.every(
    (workflow) =>
      (workflow.output_quantity_per_product ?? 0) > 0 &&
      (workflow.output_unit ?? "").trim().length > 0,
  );
}
