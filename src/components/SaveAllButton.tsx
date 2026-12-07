"use client";

import { useSavedList } from "./SavedListContext";

export function SaveAllButton({
  slugs,
  label,
}: {
  slugs: string[];
  label: string;
}) {
  const { addMany } = useSavedList();
  return (
    <button
      type="button"
      className="btn pri sm"
      onClick={() => addMany(slugs)}
    >
      + {label}
    </button>
  );
}
