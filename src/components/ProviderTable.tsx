"use client";

import { useMemo, useState } from "react";
import type { ProviderOption } from "@/data";

export function ProviderTable({ providers }: { providers: ProviderOption[] }) {
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of providers) {
      for (const t of p.tags) {
        map.set(t, (map.get(t) ?? 0) + 1);
      }
    }
    return Array.from(map.entries());
  }, [providers]);

  const visible = useMemo(() => {
    if (selectedTag === "all") return providers;
    return providers.filter((p) => p.tags.includes(selectedTag));
  }, [providers, selectedTag]);

  return (
    <section id="onde-fazer">
      <h2>Onde fazer</h2>

      <div className="prov-filters">
        <button
          type="button"
          className="key"
          aria-pressed={selectedTag === "all"}
          onClick={() => setSelectedTag("all")}
        >
          <i aria-hidden="true" />
          <span>Todos ({providers.length})</span>
        </button>
        {tags.map(([tag, count]) => (
          <button
            key={tag}
            type="button"
            className="key"
            aria-pressed={selectedTag === tag}
            onClick={() => setSelectedTag(selectedTag === tag ? "all" : tag)}
          >
            <i aria-hidden="true" />
            <span>
              {tag} ({count})
            </span>
          </button>
        ))}
      </div>

      <div className="plate" style={{ overflowX: "auto" }}>
        <table className="prov-table">
          <thead>
            <tr>
              <th>Instituição / Canal</th>
              <th>Tipo</th>
              <th>Custo estimado</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.name}>
                <td>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontWeight: 700, textDecoration: "underline" }}
                  >
                    {p.name} ↗
                  </a>
                </td>
                <td>{p.type}</td>
                <td>{p.cost}</td>
                <td>
                  <div>{p.note}</div>
                  <div className="tags" style={{ marginTop: 4 }}>
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
