import { Suspense } from "react";
import { DemoApp } from "@/components/demo-app";
export default function Page() {
  return (
    <Suspense fallback={<p>Loading preview…</p>}>
      <DemoApp screen="home" />
    </Suspense>
  );
}
