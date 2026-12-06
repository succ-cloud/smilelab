import type { Metadata } from "next";
import { Schedule } from "@/components/Schedule";

export const metadata: Metadata = {
  title: "Book a visit | The Smile Lab",
  description: "Choose a comfortable time at The Smile Lab in Douala Bonaberi. Your spot is reserved on the schedule.",
};

export default function BookPage() {
  return <Schedule />;
}
