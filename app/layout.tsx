import type { Metadata } from "next";
import { RunProvider } from "@/components/run-provider";
import { PRODUCT_NAME } from "@/lib/config";
import { OfflineReady } from "@/components/offline-ready";
import "./globals.css";
export const metadata: Metadata = {
  title: PRODUCT_NAME,
  icons: { icon: "/design/eff34f5f8e149040.svg" },
  description:
    "Four agents turn winning video patterns into a week you approve. Offline saved-response demo. Nothing is posted.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RunProvider>
          {children}
          <OfflineReady />
        </RunProvider>
      </body>
    </html>
  );
}
