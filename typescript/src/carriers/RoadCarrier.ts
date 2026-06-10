import { Carrier } from "./Carrier";
import { Shipment } from "../models/Shipment";

export class RoadCarrier implements Carrier {
  readonly name = "Road";

  isEligible(shipment: Shipment): boolean {
    return shipment.weightKg <= 500;
  }

  calculateCost(shipment: Shipment): number {
    return 10 * shipment.weightKg + 2 * shipment.distanceKm;
  }

  estimateDeliveryDays(shipment: Shipment): number {
    return Math.ceil(shipment.distanceKm / 500);
  }
}
