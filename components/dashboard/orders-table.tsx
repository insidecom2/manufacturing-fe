"use client";

import { useMemo, useState } from "react";
import { LoaderCircle, Plus, RefreshCw, Search, X } from "lucide-react";

import { CreateOrderDialog } from "@/components/dashboard/create-order-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useOrders } from "@/hooks/use-orders";
import type { OrderResponse } from "@/lib/orders";

const noOrders: OrderResponse[] = [];

export function OrdersTable() {
  const ordersQuery = useOrders();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const orders = ordersQuery.data ?? noOrders;
  const statuses = Array.from(new Set(orders.map((order) => order.status)));
  const selectedOrder = selectedOrderId
    ? orders.find((order) => order.id === selectedOrderId) ?? null
    : null;

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch =
        query.length === 0 ||
        order.order_number.toLowerCase().includes(query) ||
        order.product_id.toLowerCase().includes(query);
      return matchesSearch && (status === "All Status" || order.status === status);
    });
  }, [orders, search, status]);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e8ebf2] bg-white shadow-[0_3px_12px_rgba(28,35,58,0.045)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f5] px-4 py-4 sm:px-5">
        <div>
          <h2 className="text-[17px] font-bold tracking-[-0.035em] text-[#111522]">All Orders</h2>
          <p className="mt-0.5 text-xs text-[#64708a]">Review and track production orders.</p>
        </div>
        <div className="flex items-center gap-2.5">
          {!ordersQuery.isPending && !ordersQuery.isError ? (
            <span className="rounded-full bg-[#f0eaff] px-2.5 py-1 text-xs font-semibold text-[#642bfa]">{orders.length} orders</span>
          ) : null}
          <Button
            variant="outline"
            size="icon"
            aria-label="Reload orders"
            title="Reload orders"
            disabled={ordersQuery.isFetching}
            onClick={() => void ordersQuery.refetch()}
            className="size-9 rounded-lg border-[#e0e4ed]"
          >
            <RefreshCw aria-hidden="true" className={`size-4 ${ordersQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
          <Button
            onClick={() => setCreateOpen(true)}
            className="h-9 gap-2 rounded-lg bg-[#642bfa] px-3.5 text-xs font-semibold text-white hover:bg-[#5421e5]"
          >
            <Plus aria-hidden="true" className="size-4" /> Create Order
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 px-4 py-3 sm:px-5">
        <div className="relative min-w-[190px] flex-1 sm:max-w-[350px]">
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#596681]" />
          <Input
            aria-label="Search orders"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search order number or product ID..."
            className="h-[36px] rounded-lg border-[#e0e4ed] pl-9 text-xs placeholder:text-[#65708a]"
          />
        </div>
        <select
          aria-label="Filter orders by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-[36px] rounded-lg border border-[#e0e4ed] bg-white px-3 text-xs text-[#222b40] outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40"
        >
          <option>All Status</option>
          {statuses.map((orderStatus) => <option key={orderStatus} value={orderStatus}>{formatStatus(orderStatus)}</option>)}
        </select>
      </div>

      {ordersQuery.isPending ? (
        <div role="status" className="flex min-h-48 items-center justify-center gap-2 text-sm text-[#64708a]">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-[#642bfa]" />
          Loading orders...
        </div>
      ) : ordersQuery.isError ? (
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 px-5 text-center">
          <p role="alert" className="text-sm text-[#b42332]">{ordersQuery.error.message || "Unable to load orders."}</p>
          <Button variant="outline" size="sm" onClick={() => void ordersQuery.refetch()}>Try again</Button>
        </div>
      ) : (
        <div className="overflow-x-auto px-1 pb-2 sm:px-2">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#f7f8fa] text-[11px] font-semibold text-[#35415b]">
                <th className="px-4 py-2.5">Order number</th>
                <th className="px-3 py-2.5">Product ID</th>
                <th className="px-3 py-2.5">Quantity</th>
                <th className="px-3 py-2.5">Progress</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Created</th>
                <th className="px-3 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#edf0f5] last:border-0 hover:bg-[#fcfcfe]">
                  <td className="px-4 py-3 font-semibold text-[#5b2be8]">{order.order_number}</td>
                  <td className="px-3 py-3 font-medium text-[#46536e]">{shortId(order.product_id)}</td>
                  <td className="px-3 py-3 font-medium text-[#1b2130]">{formatQuantity(order.order_quantity)}</td>
                  <td className="px-3 py-3"><ProgressCell steps={order.workflow_steps} /></td>
                  <td className="px-3 py-3"><StatusBadge status={order.status} /></td>
                  <td className="px-3 py-3 text-[#46536e]">{formatDate(order.created_at)}</td>
                  <td className="px-3 py-3 text-right"><Button variant="outline" size="sm" onClick={() => setSelectedOrderId(order.id)} className="h-7 rounded-md px-2.5 text-[11px]">View</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredOrders.length === 0 ? <p className="px-5 py-10 text-center text-sm text-[#69758d]">{orders.length ? "No orders match these filters." : "No orders are available yet."}</p> : null}
        </div>
      )}

      {!ordersQuery.isPending && !ordersQuery.isError ? (
        <div className="flex items-center justify-between border-t border-[#edf0f5] px-5 py-3 text-xs text-[#66718a]">
          <span>Showing {filteredOrders.length} of {orders.length} orders</span>
          <span>Page 1 of 1</span>
        </div>
      ) : null}

      {selectedOrder ? (
        <OrderDialog
          order={selectedOrder}
          onClose={() => setSelectedOrderId(null)}
          onRefresh={() => void ordersQuery.refetch()}
          refreshing={ordersQuery.isFetching}
          refreshError={ordersQuery.isError ? ordersQuery.error.message : null}
        />
      ) : null}
      {createOpen ? <CreateOrderDialog onClose={() => setCreateOpen(false)} /> : null}
    </section>
  );
}

function OrderDialog({
  order,
  onClose,
  onRefresh,
  refreshing,
  refreshError,
}: {
  order: OrderResponse;
  onClose: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  refreshError: string | null;
}) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[#172033]/45 p-4">
      <section role="dialog" aria-modal="true" aria-labelledby="order-details-title" className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs font-semibold text-[#642bfa]">{order.order_number}</p><h2 id="order-details-title" className="mt-1 text-lg font-bold text-[#111522]">Order details</h2></div>
          <Button variant="ghost" size="icon" aria-label="Close order details" onClick={onClose}><X className="size-4" /></Button>
        </div>
        <dl className="mt-5 space-y-3 text-sm">
          <Detail label="Order ID" value={order.id} />
          <Detail label="Product ID" value={order.product_id} />
          <Detail label="Quantity" value={formatQuantity(order.order_quantity)} />
          <Detail label="Status" value={formatStatus(order.status)} />
          <div className="flex items-center justify-between gap-4">
            <dt className="shrink-0 text-[#69758d]">Progress</dt>
            <dd><ProgressCell steps={order.workflow_steps} /></dd>
          </div>
          <Detail label="Created" value={formatDate(order.created_at)} />
        </dl>
        <div className="mt-5 border-t border-[#edf0f5] pt-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#20283a]">Workflow steps</h3>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Refresh order details"
              title="Refresh order details"
              disabled={refreshing}
              onClick={onRefresh}
            >
              <RefreshCw aria-hidden="true" className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
            </Button>
          </div>
          {refreshError ? (
            <p role="alert" className="mt-2 text-xs text-[#b42332]">{refreshError}</p>
          ) : null}
          {order.workflow_steps.length ? (
            <ol className="mt-3 space-y-2">
              {order.workflow_steps.map((step) => (
                <li key={step.id} className="flex items-start justify-between gap-3 rounded-lg bg-[#f8f9fb] px-3 py-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-[#20283a]">{step.sequence_number}. {step.workflow_name}</span>
                    <span className="mt-0.5 block text-xs text-[#69758d]">{formatQuantity(step.completed_quantity)} / {formatQuantity(step.required_quantity)} {step.output_unit ?? ""}</span>
                    <QuantityProgress
                      completed={step.completed_quantity}
                      required={step.required_quantity}
                      label={`${step.workflow_name} quantity progress`}
                    />
                  </span>
                  <StatusBadge status={step.status} />
                </li>
              ))}
            </ol>
          ) : <p className="mt-2 text-xs text-[#69758d]">No workflow steps.</p>}
        </div>
        <Button onClick={onClose} className="mt-6 w-full bg-[#642bfa] text-white hover:bg-[#5421e5]">Done</Button>
      </section>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-4"><dt className="shrink-0 text-[#69758d]">{label}</dt><dd className="break-all text-right font-semibold text-[#1a2030]">{value}</dd></div>;
}

function QuantityProgress({
  completed,
  required,
  label,
}: {
  completed: number;
  required: number;
  label: string;
}) {
  const percent = required > 0 ? Math.min(100, Math.round((completed / required) * 100)) : 0;
  const max = Math.max(required, 1);

  return (
    <span className="mt-1.5 flex items-center gap-2">
      <span
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(completed, max)}
        aria-valuetext={`${percent}%`}
        className="block h-1.5 w-24 overflow-hidden rounded-full bg-[#e3e7ef]"
      >
        <span className="block h-full rounded-full bg-[#642bfa]" style={{ width: `${percent}%` }} />
      </span>
      <span className="text-[10px] font-semibold text-[#46536e]">{percent}%</span>
    </span>
  );
}

function ProgressCell({ steps }: { steps: OrderResponse["workflow_steps"] }) {
  const total = steps.length;
  const completed = steps.filter((step) => step.status === "COMPLETED").length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex min-w-[130px] items-center gap-2">
      <div
        role="progressbar"
        aria-label="Workflow progress"
        aria-valuemin={0}
        aria-valuemax={Math.max(total, 1)}
        aria-valuenow={completed}
        aria-valuetext={`${completed} of ${total} steps completed`}
        className="h-1.5 w-16 overflow-hidden rounded-full bg-[#edf0f5]"
      >
        <div className="h-full rounded-full bg-[#642bfa]" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-[11px] font-medium text-[#46536e]">{completed}/{total} · {percent}%</span>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const completed = status === "COMPLETED";
  const active = status === "ACTIVE" || status === "READY" || status === "IN_PROGRESS";
  const color = completed ? "bg-[#d9fbe5] text-[#138041]" : active ? "bg-[#e8f1ff] text-[#2166c4]" : "bg-[#f0f2f6] text-[#515c73]";
  return <span className={`inline-flex shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${color}`}>{formatStatus(status)}</span>;
}

function formatStatus(status: string) {
  return status.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatQuantity(quantity: number) {
  return quantity.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function shortId(id: string) {
  return id.slice(0, 8).toUpperCase();
}
