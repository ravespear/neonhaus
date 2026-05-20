"use client";

import { useMemo, useState, type MouseEvent } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

import type { LaunchGateItem } from "@/features/module-one/data/dashboard";
import { usePersistentCollection } from "@/features/module-one/hooks/use-persistent-collection";
import { Input } from "@/components/ui/input";

type EditableLaunchGateItem = LaunchGateItem & {
  id: string;
};

type EditableLaunchGateSectionProps = {
  items: LaunchGateItem[];
};

const statuses: LaunchGateItem["status"][] = ["Not Started", "In Progress", "Ready"];

function createLaunchGateItem(item: LaunchGateItem, index: number): EditableLaunchGateItem {
  return {
    ...item,
    id: `${item.item.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}-${index}`,
  };
}

function emptyLaunchGateItem(): EditableLaunchGateItem {
  return {
    id: `new-${Date.now()}`,
    item: "",
    owner: "Product Lead",
    status: "Not Started",
  };
}

function statusTone(status: LaunchGateItem["status"]) {
  if (status === "Ready") return "bg-emerald-100 text-emerald-700";
  if (status === "In Progress") return "bg-cyan-100 text-cyan-700";
  return "bg-slate-100 text-slate-600";
}

export function EditableLaunchGateSection({ items }: EditableLaunchGateSectionProps) {
  const initialItems = useMemo(
    () => items.map((item, index) => createLaunchGateItem(item, index)),
    [items],
  );

  const [gateItems, setGateItems] = usePersistentCollection<EditableLaunchGateItem>(
    "neonhaus-module-one-launch-gate-items",
    initialItems,
  );
  const [draft, setDraft] = useState<EditableLaunchGateItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const readyCount = gateItems.filter((item) => item.status === "Ready").length;
  const confidence =
    readyCount === gateItems.length ? "High" : readyCount >= Math.ceil(gateItems.length / 2) ? "Medium" : "Low";
  const recommendation =
    confidence === "High" ? "Proceed to Module 2" : "Keep validating before Module 2";

  function updateDraft<K extends keyof EditableLaunchGateItem>(
    key: K,
    value: EditableLaunchGateItem[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  function startAdd() {
    setEditingId(null);
    setDraft(emptyLaunchGateItem());
  }

  function startEdit(item: EditableLaunchGateItem) {
    setEditingId(item.id);
    setDraft({ ...item });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft(null);
  }

  function saveDraft() {
    if (!draft || !draft.item.trim()) return;

    if (editingId) {
      setGateItems((current) => current.map((item) => (item.id === editingId ? draft : item)));
    } else {
      setGateItems((current) => [draft, ...current]);
    }

    cancelEdit();
  }

  function removeItem(id: string) {
    setGateItems((current) => current.filter((item) => item.id !== id));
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
            <h2 className="text-base font-semibold">Editable launch gate</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
              Track the final readiness checks that decide whether NeonHaus should move
              from discovery into Module 2 development.
            </p>
          </div>
          <button
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
            disabled={draft !== null}
            onClick={withPreventDefault(startAdd)}
            type="button"
          >
            <Plus className="size-4" />
            Add Gate Item
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-slate-200 p-4">
            <p className="text-xs font-medium uppercase text-slate-500">Ready checks</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {readyCount}/{gateItems.length}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 p-4">
            <p className="text-xs font-medium uppercase text-slate-500">Confidence</p>
            <p className="mt-2 text-2xl font-semibold text-cyan-700">{confidence}</p>
          </div>
          <div className="rounded-md border border-slate-200 p-4">
            <p className="text-xs font-medium uppercase text-slate-500">Recommendation</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-950">{recommendation}</p>
          </div>
        </div>

        {draft ? (
          <div className="mt-5 rounded-md border border-cyan-200 bg-cyan-50/60 p-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_180px_160px]">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Gate item</span>
                <Input
                  onChange={(event) => updateDraft("item", event.target.value)}
                  placeholder="Example: 20 founding brokers identified"
                  value={draft.item}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Owner</span>
                <Input
                  onChange={(event) => updateDraft("owner", event.target.value)}
                  placeholder="Example: Founder"
                  value={draft.owner}
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-slate-600">Status</span>
                <select
                  className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-950 outline-none focus:border-slate-500"
                  onChange={(event) =>
                    updateDraft("status", event.target.value as LaunchGateItem["status"])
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
                disabled={!draft.item.trim()}
                onClick={withPreventDefault(saveDraft)}
                type="button"
              >
                <Check className="size-4" />
                Save
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5 space-y-3">
          {gateItems.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 rounded-md border border-slate-200 p-4 text-sm lg:grid-cols-[1fr_160px_130px_96px]"
            >
              <p className="font-medium text-slate-950">{item.item}</p>
              <p className="text-slate-600">{item.owner}</p>
              <span className={`h-fit w-fit rounded-md px-2 py-1 text-xs font-medium ${statusTone(item.status)}`}>
                {item.status}
              </span>
              <div className="flex justify-end gap-1">
                <button
                  aria-label={`Edit ${item.item}`}
                  className="inline-flex size-8 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700"
                  onClick={() => startEdit(item)}
                  type="button"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  aria-label={`Delete ${item.item}`}
                  className="inline-flex size-8 items-center justify-center rounded-md bg-red-50 text-red-700"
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
