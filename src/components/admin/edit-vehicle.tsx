"use client";

import { useSearchParams } from "next/navigation";
import { VehicleEditor } from "@/components/admin/vehicle-editor";

export function EditVehicle() {
  const params = useSearchParams();
  const id = params.get("id") || undefined;
  if (!id) {
    return (
      <div>
        <h1 className="font-serif text-5xl">Jármű szerkesztése</h1>
        <p className="mt-4 text-muted">Hiányzik a jármű azonosítója.</p>
      </div>
    );
  }
  return <VehicleEditor vehicleId={id} />;
}
