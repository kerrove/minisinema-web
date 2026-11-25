import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "СнимиСинема — продюсерский центр",
  description: "Кино, сериалы и новые экранные форматы продюсерского центра СнимиСинема.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="ru"><body>{children}</body></html>;
}
