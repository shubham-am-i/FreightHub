import { Carrier } from "./Carrier";
import { Shipment, CargoType } from "../models/Shipment";

// Extension: added without modifying any existing carrier — OCP in practice
export class ExpressAirCarrier implements Carrier {
  readonly name = "ExpressAir";

  isEligible(shipment: Shipment): boolean {
    return shipment.cargoType !== CargoType.HAZARDOUS;
  }

  calculateCost(shipment: Shipment): number {
    return 80 * shipment.weightKg + 5 * shipment.distanceKm;
  }

  estimateDeliveryDays(shipment: Shipment): number {
    return Math.max(1, Math.ceil(shipment.distanceKm / 4000));
  }
}
