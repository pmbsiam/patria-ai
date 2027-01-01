import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Patria AI", description: "Your AI workspace by Patria" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}