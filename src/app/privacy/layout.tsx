import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Politique de confidentialité",
  description: "How OB Solutions collects, uses and protects personal information. Comment OB Solutions protège vos renseignements personnels.",
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
