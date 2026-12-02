import type { Metadata } from "next";
import { ContactExperience } from "@/components/contact-experience";
import "./contact.css";
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Focus Web Media about branding, technology, digital marketing and media.",
};
export default function ContactPage() {
  return <ContactExperience />;
}
