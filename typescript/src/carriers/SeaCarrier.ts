import { Carrier } from "./Carrier";
import { Shipment } from "../models/Shipment";

export class SeaCarrier implements Carrier {
  readonly name = "Sea";

  isEligible(shipment: Shipment): boolean {
    return shipment.weightKg > 100;
  }

  calculateCost(shipment: Shipment): number {
    return 5 * shipment.weightKg + 1 * shipment.distanceKm;
  }

  estimateDeliveryDays(shipment: Shipment): number {
    return Math.ceil(shipment.distanceKm / 300);
  }
}
