import type { Metadata } from "next";
import { VehicleEditor } from "@/components/admin/vehicle-editor";

export const metadata: Metadata = { title: "Új jármű" };

export default function NewVehiclePage() {
  return <VehicleEditor />;
}
