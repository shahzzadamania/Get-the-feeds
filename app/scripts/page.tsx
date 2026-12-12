import { Suspense } from "react";
import { DemoApp } from "@/components/demo-app";
export default function Page() {
  return (
    <Suspense fallback={<p>Loading saved run…</p>}>
      <DemoApp screen="scripts" />
    </Suspense>
  );
}
