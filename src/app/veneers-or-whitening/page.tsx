import type { Metadata } from "next";
import { SmileGuide } from "@/components/SmileGuide";

export const metadata: Metadata = {
  title: "Veneers or Whitening: What's Right for You? | The Smile Lab",
  description:
    "General information from The Smile Lab on composite veneers and teeth whitening. A dental examination is needed before either treatment.",
};

export default function VeneersOrWhiteningPage() {
  return <SmileGuide />;
}
