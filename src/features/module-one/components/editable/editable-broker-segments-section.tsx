"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { BrokerSegment } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableBrokerSegment = BrokerSegment & {
  id: string;
};

type EditableBrokerSegmentsSectionProps = {
  segments: BrokerSegment[];
};

function createSegment(segment: BrokerSegment, index: number): EditableBrokerSegment {
  return {
    ...segment,
    id: `${segment.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptySegment(): EditableBrokerSegment {
  return {
    id: `new-${Date.now()}`,
    name: "",
    motivation: "",
    trustBarrier: "",
    fitScore: 70,
  };
}

function clampFitScore(value: string) {
  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return 0;
  }

  return Math.min(100, Math.max(0, parsed));
}

function scoreTone(score: number) {
  if (score >= 85) {
    return "bg-emerald-100 text-emerald-700";
  }

  if (score >= 70) {
    return "bg-cyan-100 text-cyan-700";
  }

  return "bg-amber-100 text-amber-800";
}

export function EditableBrokerSegmentsSection({
  segments,
}: EditableBrokerSegmentsSectionProps) {
  const initialSegments = useMemo(
    () => segments.map((segment, index) => createSegment(segment, index)),
    [segments],
  );

  const [items, setItems] = usePersistentCollection<EditableBrokerSegment>(
    "neonhaus-module-one-broker-segments",
    initialSegments,
  );
  const [draft, setDraft] = useState<EditableBrokerSegment | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const hasUnsavedDraft = draft !== null;

  function startAdd() {
    setEditingId(null);
    setDraft(emptySegment());
  }

  function handleAdd(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    startAdd();
  }

  function startEdit(item: EditableBrokerSegment) {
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

  function updateDraft<K extends keyof EditableBrokerSegment>(
    key: K,
    value: EditableBrokerSegment[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <section className="px-5 pb-8 sm:px-8">
      <div className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-base font-semibold">Editable broker segments</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Prioritize which broker profiles NeonHaus should recruit first for the
              founding broker program and early workflow validation.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={hasUnsavedDraft}
            onClick={handleAdd}
            type="button"
          >
            <Plus className="size-4" />
            Add Segment
          </button>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Segment name</span>
                <Input
                  onChange={(event) => updateDraft("name", event.target.value)}
                  placeholder="Example: Established independent broker"
                  value={draft.name}
                />
              </label>
              <label className="grid gap-1.5 lg:max-w-xs">
                <span className="text-xs font-medium text-slate-600">Fit score</span>
                <Input
                  max={100}
                  min={0}
                  onChange={(event) => updateDraft("fitScore", clampFitScore(event.target.value))}
                  type="number"
                  value={draft.fitScore}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Motivation to join</span>
                <Textarea
                  onChange={(event) => updateDraft("motivation", event.target.value)}
                  placeholder="What makes this broker likely to try NeonHaus?"
                  value={draft.motivation}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Trust barrier</span>
                <Textarea
                  onChange={(event) => updateDraft("trustBarrier", event.target.value)}
                  placeholder="What would stop this broker from trusting the platform?"
                  value={draft.trustBarrier}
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

        <div className="mt-5 grid gap-3 xl:grid-cols-2">
          {items.map((item) => (
            <div key={item.id} className="rounded-md border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-slate-950">{item.name}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.motivation}</p>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${scoreTone(
                    item.fitScore,
                  )}`}
                >
                  {item.fitScore}/100
                </span>
              </div>
              <div className="mt-4 rounded-md bg-slate-50 p-3">
                <p className="text-xs font-medium uppercase text-slate-500">Trust barrier</p>
                <p className="mt-1 text-sm leading-5 text-slate-600">{item.trustBarrier}</p>
              </div>
              <div className="mt-4 flex justify-end gap-1">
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
          Local editing is active. These segment fields will map cleanly to the future
          Supabase broker_segments table.
        </p>
      </div>
    </section>
  );
}
