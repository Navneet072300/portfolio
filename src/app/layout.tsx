import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Navneet Shahi — DevOps Engineer",
  description:
    "DevOps Engineer operating production Kubernetes on Red Hat OpenShift and AWS. GitOps with Argo CD, GitHub Actions, Terraform, Vault, Prometheus & Grafana. Argo CD (CNCF) contributor.",
  openGraph: {
    title: "Navneet Shahi — DevOps Engineer",
    description: "Kubernetes · RHEL · GitOps · Observability",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#07090c]">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
