import type { Metadata } from "next";

import { MotionProvider } from "./motion-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "СнимиСинема — продюсерский центр",
  description: "Кино, сериалы и новые экранные форматы продюсерского центра СнимиСинема.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <body><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
