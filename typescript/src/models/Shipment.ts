export enum CargoType {
  STANDARD = "STANDARD",
  FRAGILE = "FRAGILE",
  HAZARDOUS = "HAZARDOUS",
}

export interface Shipment {
  id: string;
  origin: string;
  destination: string;
  weightKg: number;
  cargoType: CargoType;
  declaredValueInr: number;
  distanceKm: number;
}

export interface RoutingResult {
  shipment: Shipment;
  carrierName: string;
  costInr: number;
  estimatedDays: number;
}
