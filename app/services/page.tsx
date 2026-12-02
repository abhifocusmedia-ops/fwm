import type { Metadata } from "next";
// import { Banner } from "@/components/sections";
import { ServicesCreative } from "@/components/services-creative";
import "./services.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the connected strategy, branding, technology, digital marketing and media capabilities of Focus Web Media.",
};
export default function Services() {
  return (
    <>
      <ServicesCreative />
      {/* <Banner /> */}
    </>
  );
}
