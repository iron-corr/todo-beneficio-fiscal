"use client";

import Link from "next/link";
import { DONE_BY_LABELS, KIND_LABELS, type TaxBreak } from "@/data";
import { formatBRL } from "@/lib/format";
import { MiniGauge } from "./MiniGauge";
import { useSavedList } from "./SavedListContext";

interface BreakRowProps {
  item: TaxBreak;
  stateNote?: string;
  highlighted?: boolean;
}

export function BreakRow({ item, stateNote, highlighted = false }: BreakRowProps) {
  const { isSaved, toggle } = useSavedList();
  const saved = isSaved(item.slug);

  return (
    <article
      id={`item-${item.slug}`}
      className={`ir${highlighted ? " hi" : ""}`}
    >
      <MiniGauge upTo={item.up_to} ended={item.status === "ended"} />

      <div>
        <Link href={`/beneficios/${item.slug}`} className="nm">
          {item.name}
        </Link>
        <p className="ds">{item.summary}</p>
        <div className="tags">
          <span>{KIND_LABELS[item.kind]}</span>
          <span>{DONE_BY_LABELS[item.done_by]}</span>
          <span className={item.deadline_bucket === "31-dez" ? "hot" : undefined}>
            {item.deadline_words}
          </span>
          {item.new_in_2025_law ? (
            <span className="hot">Novidade 2025–2026</span>
          ) : null}
          {item.status === "ended" ? (
            <span className="ended">Encerrado</span>
          ) : null}
          <span>{item.law}</span>
        </div>

        {stateNote ? <div className="stn">{stateNote}</div> : null}
      </div>

      <div className="val-col">
        {item.status === "ended" ? (
          <>
            <span className="val-lbl">Status</span>
            <span className="val-num qual">Encerrado</span>
          </>
        ) : item.up_to !== null && item.up_to > 0 ? (
          <>
            <span className="val-lbl">Até, por ano</span>
            <span className="val-num">{formatBRL(item.up_to)}</span>
            <span className="val-base">{item.worked_on}</span>
          </>
        ) : (
          <>
            <span className="val-lbl">Economia</span>
            <span className="val-num qual">{item.worth}</span>
            <span className="val-base">{item.worked_on}</span>
          </>
        )}

        <button
          type="button"
          className="sv"
          aria-pressed={saved}
          onClick={() => toggle(item.slug, item.short_name)}
        >
          {saved ? "✓ Salvo" : "+ Salvar"}
        </button>
      </div>
    </article>
  );
}
