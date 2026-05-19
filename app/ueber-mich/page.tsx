import type { Metadata } from "next";
import UeberMichClient from "./UeberMichClient";

export const metadata: Metadata = {
  title: "Über mich – Webentwickler Frankfurt | moondesignz",
  description:
    "Ich bin Webentwickler aus Frankfurt und helfe Unternehmen mit KI-gestützten Websites zu mehr Sichtbarkeit und Umsatz. Lern mich und meinen Ansatz kennen.",
  alternates: { canonical: "/ueber-mich" },
  openGraph: {
    title: "Über mich – Webentwickler Frankfurt | moondesignz",
    description:
      "Ich bin Webentwickler aus Frankfurt und helfe Unternehmen mit KI-gestützten Websites.",
    url: "https://www.moondesignz.com/ueber-mich",
    locale: "de_DE",
    type: "website",
  },
};

export default function UeberMichPage() {
  return <UeberMichClient />;
}
