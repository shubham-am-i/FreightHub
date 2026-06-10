import { Carrier } from "./Carrier";
import { Shipment, CargoType } from "../models/Shipment";

export class AirCarrier implements Carrier {
  readonly name = "Air";

  isEligible(shipment: Shipment): boolean {
    return shipment.cargoType !== CargoType.HAZARDOUS;
  }

  calculateCost(shipment: Shipment): number {
    return 50 * shipment.weightKg + 5 * shipment.distanceKm;
  }

  estimateDeliveryDays(shipment: Shipment): number {
    return Math.max(1, Math.ceil(shipment.distanceKm / 2000));
  }
}
