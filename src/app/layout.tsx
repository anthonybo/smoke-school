import type { Metadata } from "next";
import { Anton, Libre_Franklin } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Smoke School", template: "%s · Smoke School" },
  description:
    "Learn to smoke wings, ribs and tri-tip on a pellet grill by running the cooks yourself. Cook to temperature, not time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${franklin.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only-focusable paper fixed top-2 left-2 z-50 px-4 py-2 font-extrabold"
        >
          Skip to the lesson
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
