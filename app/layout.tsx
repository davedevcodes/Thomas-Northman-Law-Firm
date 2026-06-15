import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thomas Northman | Tax Lawyer & Legal Consultant",
  description:
    "Expert tax legal services — tax planning, compliance, international taxation, and dispute resolution for individuals and businesses worldwide.",
  keywords:
    "tax lawyer, tax consultant, international taxation, tax disputes, tax planning, tax compliance",
  authors: [{ name: "Thomas Northman" }],
  openGraph: {
    title: "Thomas Northman | Tax Lawyer & Legal Consultant",
    description:
      "Expert tax legal services for individuals and businesses worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}
