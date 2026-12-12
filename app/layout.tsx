import type { Metadata } from "next";
import { RunProvider } from "@/components/run-provider";
import { PRODUCT_NAME } from "@/lib/config";
import "./globals.css";
export const metadata: Metadata = {
  title: PRODUCT_NAME,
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
        <RunProvider>{children}</RunProvider>
      </body>
    </html>
  );
}
