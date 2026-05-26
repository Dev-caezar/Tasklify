import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";

import QueryProvider from "@/providers/query-provider";
import { SocketProvider } from "@/context/SocketProvider";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-ubuntu",
});

export const metadata: Metadata = {
  title: "Task Tracker",
  description: "Efficiently manage and track your daily tasks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ubuntu.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className={`${ubuntu.className} min-h-full flex flex-col bg-slate-50 text-slate-900`}
      >
        <QueryProvider>
          <SocketProvider>{children}</SocketProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
