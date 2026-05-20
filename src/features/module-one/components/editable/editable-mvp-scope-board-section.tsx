"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { MvpScopeItem } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableMvpScopeItem = MvpScopeItem & {
  id: string;
};

type EditableMvpScopeBoardSectionProps = {
  items: MvpScopeItem[];
};

const categories: MvpScopeItem["category"][] = ["Must Build", "Should Build", "Later", "Avoid"];
const risks: MvpScopeItem["riskAddressed"][] = [
  "Adoption",
  "Trust",
  "Retention",
  "Compliance",
  "Revenue",
  "Operations",
];
const complexityOptions: MvpScopeItem["complexity"][] = ["Low", "Medium", "High"];

function createScopeItem(item: MvpScopeItem, index: number): EditableMvpScopeItem {
  return {
    ...item,
    id: `${item.feature.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptyScopeItem(): EditableMvpScopeItem {
  return {
    id: `new-${Date.now()}`,
    feature: "",
    category: "Should Build",
    riskAddressed: "Adoption",
    complexity: "Medium",
    rationale: "",
  };
}

function categoryTone(category: MvpScopeItem["category"]) {
  if (category === "Must Build") return "border-emerald-200 bg-emerald-50";
  if (category === "Should Build") return "border-cyan-200 bg-cyan-50";
  if (category === "Later") return "border-slate-200 bg-slate-50";
  return "border-red-200 bg-red-50";
}

export function EditableMvpScopeBoardSection({
  items,
}: EditableMvpScopeBoardSectionProps) {
  const initialItems = useMemo(
    () => items.map((item, index) => createScopeItem(item, index)),
    [items],
  );

  const [scopeItems, setScopeItems] = usePersistentCollection<EditableMvpScopeItem>(
    "neonhaus-module-one-mvp-scope-items",
    initialItems,
  );
  const [draft, setDraft] = useState<EditableMvpScopeItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  function updateDraft<K extends keyof EditableMvpScopeItem>(
    key: K,
    value: EditableMvpScopeItem[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  function startAdd() {
    setEditingId(null);
    setDraft(emptyScopeItem());
  }

  function startEdit(item: EditableMvpScopeItem) {
    setEditingId(item.id);
    setDraft({ ...item });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft(null);
  }

  function saveDraft() {
    if (!draft || !draft.feature.trim()) return;

    if (editingId) {
      setScopeItems((current) => current.map((item) => (item.id === editingId ? draft : item)));
    } else {
      setScopeItems((current) => [draft, ...current]);
    }

    cancelEdit();
  }

  function removeItem(id: string) {
    setScopeItems((current) => current.filter((item) => item.id !== id));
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
            <h2 className="text-base font-semibold">Editable MVP scope board</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Keep the Module 2 build focused on the smallest product that can produce
              verified listings and the first co-brokered deal.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={draft !== null}
            onClick={withPreventDefault(startAdd)}
            type="button"
          >
            <Plus className="size-4" />
            Add Feature
          </button>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Feature</span>
                <Input
                  onChange={(event) => updateDraft("feature", event.target.value)}
                  placeholder="Example: Admin approval queue"
                  value={draft.feature}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Category</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("category", event.target.value as MvpScopeItem["category"])
                    }
                    value={draft.category}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Risk</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("riskAddressed", event.target.value as MvpScopeItem["riskAddressed"])
                    }
                    value={draft.riskAddressed}
                  >
                    {risks.map((risk) => (
                      <option key={risk} value={risk}>
                        {risk}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-medium text-slate-600">Complexity</span>
                  <select
                    className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                    onChange={(event) =>
                      updateDraft("complexity", event.target.value as MvpScopeItem["complexity"])
                    }
                    value={draft.complexity}
                  >
                    {complexityOptions.map((complexity) => (
                      <option key={complexity} value={complexity}>
                        {complexity}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1.5 lg:col-span-2">
                <span className="text-xs font-medium text-slate-600">Rationale</span>
                <Textarea
                  onChange={(event) => updateDraft("rationale", event.target.value)}
                  placeholder="Why does this belong in this MVP category?"
                  value={draft.rationale}
                />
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
                disabled={!draft.feature.trim()}
                onClick={withPreventDefault(saveDraft)}
                type="button"
              >
                <Check className="size-4" />
                Save
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid gap-4 xl:grid-cols-4">
          {categories.map((category) => (
            <div key={category} className={`rounded-md border p-3 ${categoryTone(category)}`}>
              <h3 className="text-sm font-semibold text-slate-950">{category}</h3>
              <div className="mt-3 space-y-3">
                {scopeItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <div key={item.id} className="rounded-md border border-white/70 bg-white p-3">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-slate-950">{item.feature}</p>
                        <div className="flex shrink-0 gap-1">
                          <button
                            aria-label={`Edit ${item.feature}`}
                            className="inline-flex size-7 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700"
                            onClick={() => startEdit(item)}
                            type="button"
                          >
                            <Pencil className="size-3.5" />
                          </button>
                          <button
                            aria-label={`Delete ${item.feature}`}
                            className="inline-flex size-7 items-center justify-center rounded-md bg-red-50 text-red-700"
                            onClick={() => removeItem(item.id)}
                            type="button"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-slate-600">{item.rationale}</p>
                      <div className="mt-3 flex flex-wrap gap-1 text-xs">
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                          {item.riskAddressed}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                          {item.complexity}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
