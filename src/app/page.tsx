import { Suspense } from "react";
import { HomeExplorer } from "@/components/HomeExplorer";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="w" style={{ padding: "48px 0" }}>
          Carregando catálogo tributário brasileiro…
        </div>
      }
    >
      <HomeExplorer />
    </Suspense>
  );
}
