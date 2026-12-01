"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type CreateProductMaterialRow = {
  key: string;
  material_name: string;
  unit: string;
  quantity: string;
};

const fieldClass = "h-[38px] rounded-lg border-[#e0e4ed] text-sm";

export function CreateProductMaterialsEditor({
  rows,
  disabled,
  onAdd,
  onRemove,
  onChange,
}: {
  rows: CreateProductMaterialRow[];
  disabled: boolean;
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (rows: CreateProductMaterialRow[]) => void;
}) {
  function updateRow(index: number, patch: Partial<CreateProductMaterialRow>) {
    onChange(
      rows.map((row, rowIndex) => (rowIndex === index ? { ...row, ...patch } : row)),
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#111522]">Materials</h3>
          <p className="text-xs text-[#69758d]">At least one material is required.</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="gap-1.5"
          disabled={disabled}
          onClick={onAdd}
        >
          <Plus aria-hidden="true" className="size-3.5" /> Add material
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e9ecf3]">
        <div className="min-w-[520px]">
          <div className="grid grid-cols-[minmax(0,1fr)_100px_120px_36px] gap-2 bg-[#f7f8fa] px-3 py-2 text-[11px] font-semibold text-[#35415b]">
            <span>Material</span>
            <span>Unit</span>
            <span>Qty / product</span>
            <span />
          </div>
          {rows.map((row, index) => (
            <div
              key={row.key}
              className="grid grid-cols-[minmax(0,1fr)_100px_120px_36px] items-center gap-2 border-t border-[#edf0f5] px-3 py-2"
            >
              <Input
                aria-label={`Material ${index + 1} name`}
                required
                maxLength={255}
                value={row.material_name}
                onChange={(event) => updateRow(index, { material_name: event.target.value })}
                disabled={disabled}
                placeholder="Screw"
                className={fieldClass}
              />
              <Input
                aria-label={`Material ${index + 1} unit`}
                required
                maxLength={50}
                value={row.unit}
                onChange={(event) => updateRow(index, { unit: event.target.value })}
                disabled={disabled}
                placeholder="pcs"
                className={fieldClass}
              />
              <Input
                aria-label={`Material ${index + 1} quantity per product`}
                type="number"
                required
                min="0"
                step="any"
                inputMode="decimal"
                value={row.quantity}
                onChange={(event) => updateRow(index, { quantity: event.target.value })}
                disabled={disabled}
                placeholder="20"
                className={fieldClass}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={`Remove material ${index + 1}`}
                disabled={disabled || rows.length === 1}
                onClick={() => onRemove(index)}
              >
                <Trash2 aria-hidden="true" className="size-3.5 text-[#b42332]" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
