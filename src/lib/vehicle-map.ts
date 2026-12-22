import rawVehicles from "@/data/vehicles.json";
import type { Vehicle, VehicleImage } from "@/lib/types";

type VehicleRow = {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  mileage_km: number;
  fuel: string;
  gearbox: string;
  price_huf: number;
  color: string | null;
  body_type: string | null;
  power_kw: number | null;
  drivetrain: string | null;
  doors: number | null;
  description: string | null;
  published: boolean;
  sold: boolean;
  hide_when_sold: boolean;
  is_demo: boolean;
  vehicle_images?: {
    id: string;
    public_url: string | null;
    storage_path: string | null;
    alt: string | null;
    sort_order: number | null;
  }[] | null;
};

export const demoVehicles = rawVehicles as Vehicle[];

export function visibleVehicles(list: Vehicle[]) {
  return list.filter((vehicle) => vehicle.published && !(vehicle.sold && vehicle.hideWhenSold));
}

export function mapVehicleRow(row: VehicleRow): Vehicle {
  const images: VehicleImage[] = (row.vehicle_images ?? [])
    .map((image) => ({
      id: image.id,
      src: image.public_url || "",
      alt: image.alt || `${row.make} ${row.model}`,
      sortOrder: image.sort_order ?? 0,
      storagePath: image.storage_path || undefined,
    }))
    .filter((image) => image.src)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return {
    id: row.id,
    slug: row.slug,
    make: row.make,
    model: row.model,
    year: row.year,
    mileageKm: row.mileage_km,
    fuel: row.fuel,
    gearbox: row.gearbox,
    priceHuf: row.price_huf,
    color: row.color || "",
    bodyType: row.body_type || "",
    powerKw: row.power_kw,
    drivetrain: row.drivetrain || "",
    doors: row.doors,
    description: row.description || "",
    published: row.published,
    sold: row.sold,
    hideWhenSold: row.hide_when_sold,
    isDemo: row.is_demo,
    images,
  };
}
