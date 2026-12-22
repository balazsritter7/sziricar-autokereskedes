export const FUELS = ["Benzin", "Dízel", "Hibrid", "Elektromos"] as const;
export const GEARBOXES = ["Manuális", "Automata"] as const;
export const BODY_TYPES = ["Limuzin", "Kombi", "Hatchback", "SUV", "Kupé", "Cabrio"] as const;
export const DRIVETRAINS = ["Első", "Hátsó", "Összkerék"] as const;
export const INQUIRY_STATUSES = ["new", "contacted", "closed"] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export type VehicleImage = {
  id: string;
  src: string;
  alt: string;
  sortOrder: number;
  storagePath?: string;
};

export type Vehicle = {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  mileageKm: number;
  fuel: string;
  gearbox: string;
  priceHuf: number;
  color: string;
  bodyType: string;
  powerKw: number | null;
  drivetrain: string;
  doors: number | null;
  description: string;
  published: boolean;
  sold: boolean;
  hideWhenSold: boolean;
  isDemo: boolean;
  images: VehicleImage[];
};

export const inquiryStatusLabel: Record<InquiryStatus, string> = {
  new: "Új",
  contacted: "Kapcsolatfelvétel megtörtént",
  closed: "Lezárva",
};
