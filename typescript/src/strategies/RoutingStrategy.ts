import { Carrier } from "../carriers/Carrier";
import { Shipment } from "../models/Shipment";

// Strategy interface — SRP: each strategy has one job
export interface RoutingStrategy {
  selectCarrier(eligible: Carrier[], shipment: Shipment): Carrier;
}

// Default: pick the cheapest carrier
export class CheapestCostStrategy implements RoutingStrategy {
  selectCarrier(eligible: Carrier[], shipment: Shipment): Carrier {
    return eligible.reduce((best, current) =>
      current.calculateCost(shipment) < best.calculateCost(shipment)
        ? current
        : best
    );
  }
}

// Extension: pick the fastest carrier (used for premium shipments)
export class FastestDeliveryStrategy implements RoutingStrategy {
  selectCarrier(eligible: Carrier[], shipment: Shipment): Carrier {
    return eligible.reduce((best, current) =>
      current.estimateDeliveryDays(shipment) < best.estimateDeliveryDays(shipment)
        ? current
        : best
    );
  }
}
