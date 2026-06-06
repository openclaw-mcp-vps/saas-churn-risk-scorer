import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Churn Risk Scorer — Score customer churn risk automatically",
  description: "Analyzes usage patterns to predict which customers will cancel. Built for SaaS founders and customer success teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="18a8db62-912e-41ac-834f-87a55b95a553"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
