import { WorkShowcase } from "@/components/work-showcase";

import "../editorial-home.css";
import "./work.css";

export const metadata = {
  title: "Our Work",
  description:
    "Explore selected brand, digital and offline projects by Focus Web Media.",
};

export default function WorkPage() {
  return <WorkShowcase />;
}