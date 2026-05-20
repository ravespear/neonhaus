"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { RegulatoryItem } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableRegulatoryItem = RegulatoryItem & {
  id: string;
};

type EditableRegulatoryChecklistSectionProps = {
  items: RegulatoryItem[];
};

const statuses: RegulatoryItem["status"][] = [
  "Needs Review",
  "In Progress",
  "Ready",
  "Blocked",
];

const riskLevels: RegulatoryItem["risk"][] = ["Low", "Medium", "High"];

function createChecklistItem(
  item: RegulatoryItem,
  index: number,
): EditableRegulatoryItem {
  return {
    ...item,
    id: `${item.area.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptyChecklistItem(): EditableRegulatoryItem {
  return {
    id: `new-${Date.now()}`,
    area: "",
    status: "Needs Review",
    risk: "Medium",
    decision: "",
  };
}

function statusTone(status: RegulatoryItem["status"]) {
  if (status === "Ready") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (status === "Blocked") {
    return "bg-red-100 text-red-700";
  }

  if (status === "In Progress") {
    return "bg-cyan-100 text-cyan-700";
  }

  return "bg-amber-100 text-amber-800";
}

function riskTone(risk: RegulatoryItem["risk"]) {
  if (risk === "High") {
    return "bg-red-50 text-red-700";
  }

  if (risk === "Medium") {
    return "bg-amber-50 text-amber-800";
  }

  return "bg-emerald-50 text-emerald-700";
}

export function EditableRegulatoryChecklistSection({
  items,
}: EditableRegulatoryChecklistSectionProps) {
  const initialItems = useMemo(
    () => items.map((item, index) => createChecklistItem(item, index)),
    [items],
  );

  const [checklistItems, setChecklistItems] =
    usePersistentCollection<EditableRegulatoryItem>(
      "neonhaus-module-one-regulatory-items",
      initialItems,
    );
  const [draft, setDraft] = useState<EditableRegulatoryItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const hasUnsavedDraft = draft !== null;

  function startAdd() {
    setEditingId(null);
    setDraft(emptyChecklistItem());
  }

  function handleAdd(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    startAdd();
  }

  function startEdit(item: EditableRegulatoryItem) {
    setEditingId(item.id);
    setDraft({ ...item });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft(null);
  }

  function handleCancel(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    cancelEdit();
  }

  function saveDraft() {
    if (!draft || !draft.area.trim()) {
      return;
    }

    if (editingId) {
      setChecklistItems((current) =>
        current.map((item) => (item.id === editingId ? draft : item)),
      );
    } else {
      setChecklistItems((current) => [draft, ...current]);
    }

    cancelEdit();
  }

  function handleSave(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    saveDraft();
  }

  function removeItem(id: string) {
    setChecklistItems((current) => current.filter((item) => item.id !== id));

    if (editingId === id) {
      cancelEdit();
    }
  }

  function updateDraft<K extends keyof EditableRegulatoryItem>(
    key: K,
    value: EditableRegulatoryItem[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <section className="px-5 pb-8 sm:px-8">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-base font-semibold">Editable regulatory checklist</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Track the legal and operating decisions NeonHaus must clarify before
              moving from discovery into the broker marketplace build.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={hasUnsavedDraft}
            onClick={handleAdd}
            type="button"
          >
            <Plus className="size-4" />
            Add Check
          </button>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">
                  Regulatory area
                </span>
                <Input
                  onChange={(event) => updateDraft("area", event.target.value)}
                  placeholder="Example: PRC license verification"
                  value={draft.area}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Status</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("status", event.target.value as RegulatoryItem["status"])
                    }
                    value={draft.status}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Risk</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("risk", event.target.value as RegulatoryItem["risk"])
                    }
                    value={draft.risk}
                  >
                    {riskLevels.map((risk) => (
                      <option key={risk} value={risk}>
                        {risk}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1.5 lg:col-span-2">
                <span className="text-xs font-medium text-slate-600">
                  Required decision
                </span>
                <Textarea
                  onChange={(event) => updateDraft("decision", event.target.value)}
                  placeholder="What decision, review, or evidence is needed?"
                  value={draft.decision}
                />
              </label>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                onClick={handleCancel}
                type="button"
              >
                <X className="size-4" />
                Cancel
              </button>
              <button
                className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!draft.area.trim()}
                onClick={handleSave}
                type="button"
              >
                <Check className="size-4" />
                Save
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5 overflow-hidden rounded-md border border-slate-200">
          <div className="hidden grid-cols-[180px_110px_90px_1fr_96px] gap-3 border-b border-slate-200 bg-slate-50 p-3 text-xs font-semibold uppercase text-slate-500 xl:grid">
            <span>Area</span>
            <span>Status</span>
            <span>Risk</span>
            <span>Required decision</span>
            <span className="text-right">Actions</span>
          </div>

          {checklistItems.map((item, index) => (
            <div
              key={item.id}
              className={`grid gap-3 p-4 text-sm xl:grid-cols-[180px_110px_90px_1fr_96px] ${
                index !== checklistItems.length - 1 ? "border-b border-slate-200" : ""
              }`}
            >
              <p className="font-medium text-slate-950">{item.area}</p>
              <span
                className={`h-fit w-fit rounded-md px-2 py-1 text-xs font-medium ${statusTone(
                  item.status,
                )}`}
              >
                {item.status}
              </span>
              <span
                className={`h-fit w-fit rounded-md px-2 py-1 text-xs font-medium ${riskTone(
                  item.risk,
                )}`}
              >
                {item.risk}
              </span>
              <p className="leading-6 text-slate-600">{item.decision}</p>
              <div className="flex justify-end gap-1">
                <button
                  aria-label={`Edit ${item.area}`}
                  className="inline-flex size-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50"
                  onClick={() => startEdit(item)}
                  type="button"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  aria-label={`Delete ${item.area}`}
                  className="inline-flex size-8 items-center justify-center rounded-md bg-red-50 text-red-700 transition-colors hover:bg-red-100"
                  onClick={() => removeItem(item.id)}
                  type="button"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          This is a readiness tracker, not legal advice. Final compliance decisions should
          be reviewed by qualified Philippine counsel or the appropriate regulatory advisor.
        </p>
      </div>
    </section>
  );
}
