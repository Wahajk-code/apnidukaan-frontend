import type { Metadata } from "next";

import "@/app/globals.css";

import { AppOverlays } from "@/components/feedback/app-overlays";
import { APP_NAME } from "@/lib/constants/app";
import { AppProvider } from "@/providers/app-provider";

export const metadata: Metadata = {
  title: `${APP_NAME} | University-first marketplace`,
  description: "A mock frontend built from Stitch designs for ApniDukaan."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
          <AppOverlays />
        </AppProvider>
      </body>
    </html>
  );
}
