"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type CreateProductWorkflowRow = {
  id: string;
  workflow_name: string;
  sequence_number: string;
  output_quantity: string;
  output_unit: string;
  material_keys: string[];
};

export type CreateProductMaterialOption = {
  key: string;
  material_name: string;
};

const fieldClass = "h-[38px] rounded-lg border-[#e0e4ed] text-sm";

export function CreateProductWorkflowsEditor({
  rows,
  materials,
  disabled,
  onAdd,
  onRemove,
  onChange,
}: {
  rows: CreateProductWorkflowRow[];
  materials: CreateProductMaterialOption[];
  disabled: boolean;
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (rows: CreateProductWorkflowRow[]) => void;
}) {
  function updateRow(index: number, patch: Partial<CreateProductWorkflowRow>) {
    onChange(
      rows.map((row, rowIndex) => (rowIndex === index ? { ...row, ...patch } : row)),
    );
  }

  function toggleMaterialKey(index: number, key: string) {
    const row = rows[index];
    const materialKeys = row.material_keys.includes(key)
      ? row.material_keys.filter((value) => value !== key)
      : [...row.material_keys, key];
    updateRow(index, { material_keys: materialKeys });
  }

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#111522]">Workflows</h3>
          <p className="text-xs text-[#69758d]">Each step needs an output and at least one material.</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="gap-1.5"
          disabled={disabled}
          onClick={onAdd}
        >
          <Plus aria-hidden="true" className="size-3.5" /> Add workflow
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((row, index) => (
          <article key={row.id} className="rounded-xl border border-[#e9ecf3] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#35415b]">Workflow {index + 1}</p>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={`Remove workflow ${index + 1}`}
                disabled={disabled || rows.length === 1}
                onClick={() => onRemove(index)}
              >
                <Trash2 aria-hidden="true" className="size-3.5 text-[#b42332]" />
              </Button>
            </div>

            <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1fr)_96px_120px_100px]">
              <label className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#35415b]">Name</span>
                <Input
                  required
                  maxLength={255}
                  value={row.workflow_name}
                  onChange={(event) => updateRow(index, { workflow_name: event.target.value })}
                  disabled={disabled}
                  placeholder="Assemble legs"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#35415b]">Sequence</span>
                <Input
                  type="number"
                  required
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={row.sequence_number}
                  onChange={(event) => updateRow(index, { sequence_number: event.target.value })}
                  disabled={disabled}
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#35415b]">Output qty</span>
                <Input
                  type="number"
                  required
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={row.output_quantity}
                  onChange={(event) => updateRow(index, { output_quantity: event.target.value })}
                  disabled={disabled}
                  placeholder="4"
                  className={fieldClass}
                />
              </label>
              <label className="space-y-1">
                <span className="block text-[11px] font-semibold text-[#35415b]">Output unit</span>
                <Input
                  required
                  maxLength={50}
                  value={row.output_unit}
                  onChange={(event) => updateRow(index, { output_unit: event.target.value })}
                  disabled={disabled}
                  placeholder="pcs"
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="mt-3">
              <p className="text-[11px] font-semibold text-[#35415b]">Materials used</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {materials.length === 0 ? (
                  <p className="text-xs text-[#69758d]">Add a material first.</p>
                ) : (
                  materials.map((material, materialIndex) => (
                    <label
                      key={material.key}
                      className="flex items-center gap-1.5 rounded-lg border border-[#e0e4ed] px-2 py-1 text-xs text-[#35415b]"
                    >
                      <input
                        type="checkbox"
                        checked={row.material_keys.includes(material.key)}
                        disabled={disabled}
                        onChange={() => toggleMaterialKey(index, material.key)}
                        className="size-3.5 accent-[#642bfa]"
                      />
                      <span>{material.material_name.trim() || `Material ${materialIndex + 1}`}</span>
                    </label>
                  ))
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
