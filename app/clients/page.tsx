import { redirect } from "next/navigation";

/* Clients page temporarily disabled.

import type { Metadata } from "next";
import { ClientsShowcase } from "@/components/clients-showcase";
import "./clients.css";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Meet the brands and organizations Focus Web Media has worked with across strategy, creativity, technology and media.",
};

export default function ClientsPage() {
  return <ClientsShowcase />;
}

*/

export default function ClientsPage() {
  redirect("/");
}