import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayrollOS — Payroll workspace",
  description: "A clean payroll management workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}