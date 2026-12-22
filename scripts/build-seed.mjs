import { readFileSync, writeFileSync } from "node:fs";

const vehicles = JSON.parse(readFileSync(new URL("../src/data/vehicles.json", import.meta.url), "utf8"));

function sqlText(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

const vehicleSql = vehicles
  .map(
    (vehicle) => `insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  ${sqlText(vehicle.id)}::uuid, ${sqlText(vehicle.slug)}, ${sqlText(vehicle.make)}, ${sqlText(vehicle.model)}, ${vehicle.year}, ${vehicle.mileageKm}, ${sqlText(vehicle.fuel)}, ${sqlText(vehicle.gearbox)}, ${vehicle.priceHuf}, ${sqlText(vehicle.color)}, ${sqlText(vehicle.bodyType)}, ${vehicle.powerKw ?? "null"}, ${sqlText(vehicle.drivetrain)}, ${vehicle.doors ?? "null"}, ${sqlText(vehicle.description)}, ${vehicle.published}, ${vehicle.sold}, ${vehicle.hideWhenSold}, ${vehicle.isDemo}
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;`,
  )
  .join("\n\n");

const imageSql = vehicles
  .flatMap((vehicle) =>
    vehicle.images.map(
      (image) => `insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values (${sqlText(image.id)}::uuid, ${sqlText(vehicle.id)}::uuid, ${sqlText(image.storagePath)}, ${sqlText(image.src)}, ${sqlText(image.alt)}, ${image.sortOrder})
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;`,
    ),
  )
  .join("\n\n");

writeFileSync(
  new URL("../supabase/seed.sql", import.meta.url),
  `-- Demó járművek. A hirdetések is_demo = true jelölést kapnak.
-- A fotók a weboldal public/images/demo mappájára mutatnak, nem a Storage-ra.
-- Éles készlet előtt ezeket a sorokat vonja vissza vagy törölje.

${vehicleSql}

${imageSql}
`,
);
console.log("supabase/seed.sql frissítve");
