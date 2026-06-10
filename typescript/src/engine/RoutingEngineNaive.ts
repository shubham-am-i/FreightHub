import { Carrier } from "../carriers/Carrier";
import { Shipment, RoutingResult } from "../models/Shipment";
import { ShipmentObserver } from "../observers/ShipmentObserver";
import { NoEligibleCarrierError } from "../exceptions/NoEligibleCarrierError";

export class RoutingEngine {
  private carriers: Carrier[] = [];
  private observers: ShipmentObserver[] = [];

  registerCarrier(carrier: Carrier): this {
    this.carriers.push(carrier);
    return this;
  }

  subscribe(observer: ShipmentObserver): this {
    this.observers.push(observer);
    return this;
  }

  route(shipment: Shipment): RoutingResult {
    // 1. collect all eligible carriers
    const eligible = this.carriers.filter((c) => c.isEligible(shipment));

    // 2. if none, fail loudly
    if (eligible.length === 0) {
      throw new NoEligibleCarrierError(shipment.id);
    }

    // 3. pick the cheapest — SELECTION LOGIC HARDCODED HERE
    const selected = eligible.reduce((best, current) =>
      current.calculateCost(shipment) < best.calculateCost(shipment)
        ? current
        : best
    );

    // 4. build result + notify
    const result: RoutingResult = {
      shipment,
      carrierName: selected.name,
      costInr: selected.calculateCost(shipment),
      estimatedDays: selected.estimateDeliveryDays(shipment),
    };
    this.notifyObservers(result);
    return result;
  }

  private notifyObservers(result: RoutingResult): void {
    this.observers.forEach((o) => o.onShipmentRouted(result));
  }
}
