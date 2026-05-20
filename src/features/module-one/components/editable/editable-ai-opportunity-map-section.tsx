"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { AiPriority } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableAiPriority = AiPriority & {
  id: string;
};

type EditableAiOpportunityMapSectionProps = {
  opportunities: AiPriority[];
};

const statuses: AiPriority["status"][] = ["Build now", "Phase 1.5", "Later"];
const ratingOptions: AiPriority["businessValue"][] = ["Low", "Medium", "High"];

function createOpportunity(item: AiPriority, index: number): EditableAiPriority {
  return {
    ...item,
    id: `${item.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptyOpportunity(): EditableAiPriority {
  return {
    id: `new-${Date.now()}`,
    label: "",
    status: "Later",
    reason: "",
    businessValue: "Medium",
    complexity: "Medium",
    humanReview: true,
    dataNeeded: "",
  };
}

function statusTone(status: AiPriority["status"]) {
  if (status === "Build now") return "bg-emerald-100 text-emerald-700";
  if (status === "Phase 1.5") return "bg-cyan-100 text-cyan-700";
  return "bg-slate-100 text-slate-600";
}

function ratingTone(value: "Low" | "Medium" | "High") {
  if (value === "High") return "text-emerald-700";
  if (value === "Medium") return "text-amber-700";
  return "text-slate-500";
}

export function EditableAiOpportunityMapSection({
  opportunities,
}: EditableAiOpportunityMapSectionProps) {
  const initialItems = useMemo(
    () => opportunities.map((item, index) => createOpportunity(item, index)),
    [opportunities],
  );

  const [items, setItems] = usePersistentCollection<EditableAiPriority>(
    "neonhaus-module-one-ai-opportunities",
    initialItems,
  );
  const [draft, setDraft] = useState<EditableAiPriority | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const hasUnsavedDraft = draft !== null;

  function updateDraft<K extends keyof EditableAiPriority>(
    key: K,
    value: EditableAiPriority[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  function startAdd() {
    setEditingId(null);
    setDraft(emptyOpportunity());
  }

  function startEdit(item: EditableAiPriority) {
    setEditingId(item.id);
    setDraft({ ...item });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft(null);
  }

  function saveDraft() {
    if (!draft || !draft.label.trim()) return;

    if (editingId) {
      setItems((current) => current.map((item) => (item.id === editingId ? draft : item)));
    } else {
      setItems((current) => [draft, ...current]);
    }

    cancelEdit();
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    if (editingId === id) cancelEdit();
  }

  function withPreventDefault(action: () => void) {
    return (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      action();
    };
  }

  return (
    <section className="px-5 pb-8 sm:px-8">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-base font-semibold">Editable AI opportunity map</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Decide which AI features belong in the MVP, which need more data, and which
              should wait until NeonHaus has transaction volume.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={hasUnsavedDraft}
            onClick={withPreventDefault(startAdd)}
            type="button"
          >
            <Plus className="size-4" />
            Add AI Feature
          </button>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">AI feature</span>
                <Input
                  onChange={(event) => updateDraft("label", event.target.value)}
                  placeholder="Example: Duplicate listing detection"
                  value={draft.label}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Phase</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("status", event.target.value as AiPriority["status"])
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
                  <span className="text-xs font-medium text-slate-600">Value</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("businessValue", event.target.value as AiPriority["businessValue"])
                    }
                    value={draft.businessValue}
                  >
                    {ratingOptions.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Complexity</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("complexity", event.target.value as AiPriority["complexity"])
                    }
                    value={draft.complexity}
                  >
                    {ratingOptions.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Why this phase?</span>
                <Textarea
                  onChange={(event) => updateDraft("reason", event.target.value)}
                  placeholder="Why build now, later, or in phase 1.5?"
                  value={draft.reason}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Data needed</span>
                <Textarea
                  onChange={(event) => updateDraft("dataNeeded", event.target.value)}
                  placeholder="What data must exist for this AI feature?"
                  value={draft.dataNeeded}
                />
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  checked={draft.humanReview}
                  className="size-4"
                  onChange={(event) => updateDraft("humanReview", event.target.checked)}
                  type="checkbox"
                />
                Requires human review
              </label>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                onClick={withPreventDefault(cancelEdit)}
                type="button"
              >
                <X className="size-4" />
                Cancel
              </button>
              <button
                className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!draft.label.trim()}
                onClick={withPreventDefault(saveDraft)}
                type="button"
              >
                <Check className="size-4" />
                Save
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid gap-3">
          {items.map((item) => (
            <div key={item.id} className="rounded-md border border-slate-200 p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-slate-950">{item.label}</p>
                    <span className={`rounded-md px-2 py-1 text-xs font-medium ${statusTone(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Data needed: {item.dataNeeded}
                  </p>
                </div>
                <div className="grid gap-2 text-xs sm:grid-cols-3 lg:w-72">
                  <span className="rounded-md bg-slate-50 px-2 py-1">
                    Value: <strong className={ratingTone(item.businessValue)}>{item.businessValue}</strong>
                  </span>
                  <span className="rounded-md bg-slate-50 px-2 py-1">
                    Complexity: <strong className={ratingTone(item.complexity)}>{item.complexity}</strong>
                  </span>
                  <span className="rounded-md bg-slate-50 px-2 py-1">
                    Review: <strong>{item.humanReview ? "Yes" : "No"}</strong>
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-1">
                <button
                  aria-label={`Edit ${item.label}`}
                  className="inline-flex size-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50"
                  onClick={() => startEdit(item)}
                  type="button"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  aria-label={`Delete ${item.label}`}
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
      </div>
    </section>
  );
}
