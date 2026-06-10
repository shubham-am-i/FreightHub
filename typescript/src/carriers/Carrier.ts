import { Shipment } from "../models/Shipment";

export interface Carrier {
  readonly name: string;
  isEligible(shipment: Shipment): boolean;
  calculateCost(shipment: Shipment): number;
  estimateDeliveryDays(shipment: Shipment): number;
}
