import type { Metadata } from "next";
import { InquiryManager } from "@/components/admin/inquiry-manager";

export const metadata: Metadata = { title: "Érdeklődések" };

export default function InquiriesPage() {
  return <InquiryManager />;
}
