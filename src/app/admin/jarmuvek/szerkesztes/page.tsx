import type { Metadata } from "next";
import { Suspense } from "react";
import { EditVehicle } from "@/components/admin/edit-vehicle";

export const metadata: Metadata = { title: "Jármű szerkesztése" };

export default function EditVehiclePage() {
  return (
    <Suspense fallback={<h1 className="font-serif text-5xl">Jármű szerkesztése</h1>}>
      <EditVehicle />
    </Suspense>
  );
}
