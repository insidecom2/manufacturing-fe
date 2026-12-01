"use client";

import { type FormEvent, useRef, useState } from "react";
import { LoaderCircle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateProduct } from "@/hooks/use-products";
import { CreateProductRequestSchema } from "@/lib/products";

import {
  CreateProductMaterialsEditor,
  type CreateProductMaterialRow,
} from "./create-product-materials-editor";
import {
  CreateProductWorkflowsEditor,
  type CreateProductWorkflowRow,
} from "./create-product-workflows-editor";

export function CreateProductDialog({ onClose }: { onClose: () => void }) {
  const createProductMutation = useCreateProduct();
  const nextId = useRef(3);
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">("ACTIVE");
  const [showValidation, setShowValidation] = useState(false);
  const [materialRows, setMaterialRows] = useState<CreateProductMaterialRow[]>([
    { key: "material-1", material_name: "", unit: "", quantity: "" },
  ]);
  const [workflowRows, setWorkflowRows] = useState<CreateProductWorkflowRow[]>([
    {
      id: "workflow-2",
      workflow_name: "",
      sequence_number: "1",
      output_quantity: "",
      output_unit: "",
      material_keys: [],
    },
  ]);

  function createMaterialRow(): CreateProductMaterialRow {
    return {
      key: `material-${nextId.current++}`,
      material_name: "",
      unit: "",
      quantity: "",
    };
  }

  function createWorkflowRow(): CreateProductWorkflowRow {
    return {
      id: `workflow-${nextId.current++}`,
      workflow_name: "",
      sequence_number: "1",
      output_quantity: "",
      output_unit: "",
      material_keys: [],
    };
  }

  const materialOptions = materialRows.map((row) => ({
    key: row.key,
    material_name: row.material_name,
  }));

  const payload = CreateProductRequestSchema.safeParse({
    product_name: productName.trim(),
    description: description.trim() || undefined,
    status,
    materials: materialRows.map((row) => ({
      key: row.key,
      material_name: row.material_name.trim(),
      unit: row.unit.trim(),
      quantity_per_product: Number(row.quantity),
    })),
    workflows: workflowRows.map((row) => ({
      workflow_name: row.workflow_name.trim(),
      sequence_number: Number(row.sequence_number),
      output_quantity_per_product: Number(row.output_quantity),
      output_unit: row.output_unit.trim(),
      material_keys: row.material_keys,
    })),
  });

  const validationMessage = payload.success
    ? null
    : (payload.error.issues[0]?.message ?? "Enter valid product details.");

  function addMaterial() {
    setMaterialRows((rows) => [...rows, createMaterialRow()]);
  }

  function removeMaterial(index: number) {
    const removedKey = materialRows[index].key;
    setMaterialRows((rows) => rows.filter((_, rowIndex) => rowIndex !== index));
    setWorkflowRows((rows) =>
      rows.map((row) => ({
        ...row,
        material_keys: row.material_keys.filter((key) => key !== removedKey),
      })),
    );
  }

  function addWorkflow() {
    setWorkflowRows((rows) => [
      ...rows,
      { ...createWorkflowRow(), sequence_number: String(rows.length + 1) },
    ]);
  }

  function removeWorkflow(index: number) {
    setWorkflowRows((rows) => rows.filter((_, rowIndex) => rowIndex !== index));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowValidation(true);
    if (!payload.success || createProductMutation.isPending) return;

    createProductMutation.mutate(payload.data, { onSuccess: onClose });
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[#172033]/45 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-product-title"
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-[#edf0f5] px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-[#642bfa]">New product</p>
            <h2 id="create-product-title" className="mt-1 text-lg font-bold text-[#111522]">
              Create product
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close create product dialog"
            disabled={createProductMutation.isPending}
            onClick={onClose}
          >
            <X className="size-4" />
          </Button>
        </div>

        <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={handleSubmit}>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#35415b]">Product name</span>
                <Input
                  required
                  maxLength={255}
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                  disabled={createProductMutation.isPending}
                  placeholder="Table"
                  className="h-[38px] rounded-lg border-[#e0e4ed] text-sm"
                />
              </label>
              <label className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#35415b]">Status</span>
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as "ACTIVE" | "INACTIVE")
                  }
                  disabled={createProductMutation.isPending}
                  className="h-[38px] w-full rounded-lg border border-[#e0e4ed] bg-white px-3 text-sm text-[#222b40] outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="block text-xs font-semibold text-[#35415b]">Description</span>
              <textarea
                rows={2}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                disabled={createProductMutation.isPending}
                placeholder="Optional product details"
                className="w-full resize-none rounded-lg border border-[#e0e4ed] bg-white px-3 py-2 text-sm text-[#222b40] outline-none focus-visible:ring-2 focus-visible:ring-[#7540ff]/40 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </label>

            <CreateProductMaterialsEditor
              rows={materialRows}
              disabled={createProductMutation.isPending}
              onAdd={addMaterial}
              onRemove={removeMaterial}
              onChange={setMaterialRows}
            />

            <CreateProductWorkflowsEditor
              rows={workflowRows}
              materials={materialOptions}
              disabled={createProductMutation.isPending}
              onAdd={addWorkflow}
              onRemove={removeWorkflow}
              onChange={setWorkflowRows}
            />

            {showValidation && validationMessage ? (
              <p role="alert" className="text-xs text-[#b42332]">
                {validationMessage}
              </p>
            ) : null}

            {createProductMutation.isError ? (
              <p role="alert" className="text-sm text-[#b42332]">
                {createProductMutation.error.message || "Unable to create the product."}
              </p>
            ) : null}
          </div>

          <div className="flex justify-end gap-2 border-t border-[#edf0f5] px-5 py-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={createProductMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="gap-2 bg-[#642bfa] text-white hover:bg-[#5421e5]"
              disabled={createProductMutation.isPending}
            >
              {createProductMutation.isPending ? (
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              ) : null}
              {createProductMutation.isPending ? "Creating..." : "Create product"}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
