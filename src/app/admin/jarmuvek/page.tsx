import type { Metadata } from "next";
import { VehicleList } from "@/components/admin/vehicle-list";

export const metadata: Metadata = { title: "Járművek" };

export default function AdminVehiclesPage() {
  return <VehicleList />;
}
