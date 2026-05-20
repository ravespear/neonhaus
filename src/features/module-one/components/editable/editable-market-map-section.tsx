"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { CompetitorSignal } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableCompetitor = CompetitorSignal & {
  id: string;
};

type EditableMarketMapSectionProps = {
  competitors: CompetitorSignal[];
};

const threatLevels: CompetitorSignal["threatLevel"][] = ["Low", "Medium", "High"];

function createCompetitor(competitor: CompetitorSignal, index: number): EditableCompetitor {
  return {
    ...competitor,
    id: `${competitor.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptyCompetitor(): EditableCompetitor {
  return {
    id: `new-${Date.now()}`,
    name: "",
    category: "",
    gap: "",
    neonHausAdvantage: "",
    threatLevel: "Medium",
  };
}

export function EditableMarketMapSection({ competitors }: EditableMarketMapSectionProps) {
  const initialCompetitors = useMemo(
    () => competitors.map((competitor, index) => createCompetitor(competitor, index)),
    [competitors],
  );

  const [items, setItems] = usePersistentCollection<EditableCompetitor>(
    "neonhaus-module-one-competitors",
    initialCompetitors,
  );
  const [draft, setDraft] = useState<EditableCompetitor | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const hasUnsavedDraft = draft !== null;

  function startAdd() {
    setEditingId(null);
    setDraft(emptyCompetitor());
  }

  function handleAdd(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    startAdd();
  }

  function startEdit(item: EditableCompetitor) {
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
    if (!draft || !draft.name.trim()) {
      return;
    }

    if (editingId) {
      setItems((current) => current.map((item) => (item.id === editingId ? draft : item)));
    } else {
      setItems((current) => [draft, ...current]);
    }

    cancelEdit();
  }

  function handleSave(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    saveDraft();
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));

    if (editingId === id) {
      cancelEdit();
    }
  }

  function updateDraft<K extends keyof EditableCompetitor>(
    key: K,
    value: EditableCompetitor[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <section className="px-5 pb-8 sm:px-8">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-base font-semibold">Editable market map</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Manage the competitor signals that define NeonHaus as broker cooperation
              infrastructure instead of another listing portal.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={hasUnsavedDraft}
            onClick={handleAdd}
            type="button"
          >
            <Plus className="size-4" />
            Add Competitor
          </button>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Competitor</span>
                <Input
                  onChange={(event) => updateDraft("name", event.target.value)}
                  placeholder="Example: Lamudi PH"
                  value={draft.name}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Category</span>
                <Input
                  onChange={(event) => updateDraft("category", event.target.value)}
                  placeholder="Example: Consumer listing portal"
                  value={draft.category}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Critical gap</span>
                <Textarea
                  onChange={(event) => updateDraft("gap", event.target.value)}
                  placeholder="What does this competitor fail to solve?"
                  value={draft.gap}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">NeonHaus advantage</span>
                <Textarea
                  onChange={(event) => updateDraft("neonHausAdvantage", event.target.value)}
                  placeholder="Why does NeonHaus win here?"
                  value={draft.neonHausAdvantage}
                />
              </label>
              <label className="grid gap-1.5 lg:max-w-xs">
                <span className="text-xs font-medium text-slate-600">Threat level</span>
                <select
                  className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                  onChange={(event) =>
                    updateDraft(
                      "threatLevel",
                      event.target.value as CompetitorSignal["threatLevel"],
                    )
                  }
                  value={draft.threatLevel}
                >
                  {threatLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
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
                disabled={!draft.name.trim()}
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
          <div className="hidden grid-cols-[160px_1fr_1.3fr_110px_96px] gap-3 border-b border-slate-200 bg-slate-50 p-3 text-xs font-semibold uppercase text-slate-500 xl:grid">
            <span>Competitor</span>
            <span>Category</span>
            <span>Gap and NeonHaus advantage</span>
            <span>Threat</span>
            <span className="text-right">Actions</span>
          </div>

          {items.map((item, index) => (
            <div
              key={item.id}
              className={`grid gap-3 p-4 text-sm xl:grid-cols-[160px_1fr_1.3fr_110px_96px] ${
                index !== items.length - 1 ? "border-b border-slate-200" : ""
              }`}
            >
              <div>
                <p className="font-medium text-slate-950">{item.name}</p>
                <p className="mt-1 text-xs text-slate-500 xl:hidden">{item.category}</p>
              </div>
              <p className="hidden text-slate-600 xl:block">{item.category}</p>
              <div>
                <p className="text-slate-600">{item.gap}</p>
                <p className="mt-1 text-xs leading-5 text-cyan-700">
                  {item.neonHausAdvantage}
                </p>
              </div>
              <span className="h-fit w-fit rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                {item.threatLevel}
              </span>
              <div className="flex justify-end gap-1">
                <button
                  aria-label={`Edit ${item.name}`}
                  className="inline-flex size-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50"
                  onClick={() => startEdit(item)}
                  type="button"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  aria-label={`Delete ${item.name}`}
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
          Local editing is active. Supabase persistence will be added after the editable screen
          patterns are approved.
        </p>
      </div>
    </section>
  );
}
