-- Demó járművek. A hirdetések is_demo = true jelölést kapnak.
-- A fotók a weboldal public/images/demo mappájára mutatnak, nem a Storage-ra.
-- Éles készlet előtt ezeket a sorokat vonja vissza vagy törölje.

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111101'::uuid, 'mercedes-amg-gt-2018', 'Mercedes-AMG', 'GT', 2018, 47000, 'Benzin', 'Automata', 27900000, 'Szürke', 'Kupé', 350, 'Hátsó', 2, 'Demó adatlap egy szürke Mercedes-AMG GT kupéhoz. A fotók és az adatok a hirdetés szerkezetét mutatják. A jármű nem a Sziricar készlete, és nem tekinthető meg a telephelyen. A végleges hirdetésben az autó állapota és felszereltsége szerepel majd.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111102'::uuid, 'bmw-m5-2019', 'BMW', 'M5', 2019, 62000, 'Benzin', 'Automata', 18990000, 'Fehér', 'Limuzin', 441, 'Összkerék', 4, 'Demó adatlap egy fehér BMW M5 limuzinhoz. A jármű nem része a Sziricar valós készletének. A benzines, automata, összkerékhajtású specifikáció a szűrők és az adatlap bemutatására szolgál. Az éles szöveg helyére az autó előélete kerül.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111103'::uuid, 'audi-rs6-avant-2020', 'Audi', 'RS 6 Avant', 2020, 54000, 'Benzin', 'Automata', 32900000, 'Fekete', 'Kombi', 441, 'Összkerék', 5, 'Demó adatlap egy fekete Audi RS 6 Avant kombihoz. Az autó nem áll a pécsi telephelyen, és nem megvásárolható. A példa a kombi kivitel és a részletes specifikáció megjelenítését szolgálja.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111104'::uuid, 'bmw-m4-2022', 'BMW', 'M4', 2022, 28000, 'Benzin', 'Automata', 21490000, 'Piros', 'Kupé', 353, 'Hátsó', 2, 'Demó adatlap eladott státusszal. A piros BMW M4 nem szerepel a kereskedés valós készletében. A példa azt mutatja, hogyan jelölhető egy hirdetés eladottnak, miközben még látható marad. A leírás helye a valós autónál töltendő ki.', true, true, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111105'::uuid, 'audi-rs7-sportback-2021', 'Audi', 'RS 7 Sportback', 2021, 41000, 'Benzin', 'Automata', 34500000, 'Szürke', 'Limuzin', 441, 'Összkerék', 5, 'Demó adatlap. A szürke Audi RS 7 Sportback kizárólag a weboldal kipróbálásához szerepel itt, nem a Sziricar készletének része. Az éles hirdetésben a konkrét autó felszereltsége olvasható majd.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111106'::uuid, 'volvo-xc60-2019', 'Volvo', 'XC60', 2019, 112000, 'Dízel', 'Automata', 12450000, 'Kék', 'SUV', 140, 'Összkerék', 5, 'Demó adatlap egy kék Volvo XC60 terepjáróhoz. A dízel, automata specifikáció példaadat a szűrőkhöz. A jármű nem tekinthető meg a Csillag utcában. A valós készlet feltöltéséig ez a hirdetés csak bemutató.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111107'::uuid, 'volkswagen-polo-2018', 'Volkswagen', 'Polo', 2018, 89000, 'Benzin', 'Manuális', 3490000, 'Kék', 'Hatchback', 70, 'Első', 5, 'Demó adatlap egy kék Volkswagen Polohoz. A kisebb, kézi váltós, benzines példa a szűrők működését szemlélteti. Az autó nem szerepel a Sziricar valós készletében, és az adatok nem egy konkrét, átvizsgált példányt írnak le.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicles (
  id, slug, make, model, year, mileage_km, fuel, gearbox, price_huf, color, body_type, power_kw, drivetrain, doors, description, published, sold, hide_when_sold, is_demo
) values (
  '11111111-1111-4111-8111-111111111108'::uuid, 'toyota-corolla-2022', 'Toyota', 'Corolla', 2022, 24000, 'Hibrid', 'Automata', 8790000, 'Fehér', 'Limuzin', 90, 'Első', 4, 'Demó adatlap egy fehér Toyota Corolla hibridhez. A hibrid üzemanyag és az automata váltó a szűrők bemutatására szolgál. Az autó nem a Sziricar Autókereskedelmi Kft. készletének része.', true, false, false, true
)
on conflict (id) do update set
  slug = excluded.slug, make = excluded.make, model = excluded.model, year = excluded.year, mileage_km = excluded.mileage_km, fuel = excluded.fuel, gearbox = excluded.gearbox, price_huf = excluded.price_huf, color = excluded.color, body_type = excluded.body_type, power_kw = excluded.power_kw, drivetrain = excluded.drivetrain, doors = excluded.doors, description = excluded.description, published = excluded.published, sold = excluded.sold, hide_when_sold = excluded.hide_when_sold, is_demo = excluded.is_demo;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa101'::uuid, '11111111-1111-4111-8111-111111111101'::uuid, '/images/demo/amg-gt-1.jpg', '/images/demo/amg-gt-1.jpg', 'Demó fotó: szürke Mercedes-AMG GT, háromnegyedes elölnézet.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa102'::uuid, '11111111-1111-4111-8111-111111111101'::uuid, '/images/demo/amg-gt-2.jpg', '/images/demo/amg-gt-2.jpg', 'Demó fotó: sötétszürke Mercedes-AMG GT, kikötői háttérrel.', 1)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa201'::uuid, '11111111-1111-4111-8111-111111111102'::uuid, '/images/demo/bmw-m5-1.jpg', '/images/demo/bmw-m5-1.jpg', 'Demó fotó: fehér BMW M5, mozgásban, városi úton.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa301'::uuid, '11111111-1111-4111-8111-111111111103'::uuid, '/images/demo/audi-rs6-1.jpg', '/images/demo/audi-rs6-1.jpg', 'Demó fotó: fekete Audi RS 6 Avant, szemből.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa401'::uuid, '11111111-1111-4111-8111-111111111104'::uuid, '/images/demo/bmw-m4-1.jpg', '/images/demo/bmw-m4-1.jpg', 'Demó fotó: piros BMW M4 kupé egy bemutatóterem előtt.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa501'::uuid, '11111111-1111-4111-8111-111111111105'::uuid, '/images/demo/audi-rs7-1.jpg', '/images/demo/audi-rs7-1.jpg', 'Demó fotó: szürke Audi RS 7 Sportback, kikötői háttérrel.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa502'::uuid, '11111111-1111-4111-8111-111111111105'::uuid, '/images/demo/audi-rs7-2.jpg', '/images/demo/audi-rs7-2.jpg', 'Demó fotó: világosszürke Audi RS 7 Sportback, hegyi úton.', 1)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa601'::uuid, '11111111-1111-4111-8111-111111111106'::uuid, '/images/demo/xc60-1.jpg', '/images/demo/xc60-1.jpg', 'Demó fotó: kék Volvo XC60 egy mezőn.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa701'::uuid, '11111111-1111-4111-8111-111111111107'::uuid, '/images/demo/polo-1.jpg', '/images/demo/polo-1.jpg', 'Demó fotó: kék Volkswagen Polo, háromnegyedes nézet.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;

insert into public.vehicle_images (id, vehicle_id, storage_path, public_url, alt, sort_order)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaa801'::uuid, '11111111-1111-4111-8111-111111111108'::uuid, '/images/demo/corolla-1.jpg', '/images/demo/corolla-1.jpg', 'Demó fotó: fehér Toyota Corolla a tengerparton.', 0)
on conflict (id) do update set vehicle_id = excluded.vehicle_id, storage_path = excluded.storage_path, public_url = excluded.public_url, alt = excluded.alt, sort_order = excluded.sort_order;
