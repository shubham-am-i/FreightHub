import { Carrier } from "../carriers/Carrier";
import { Shipment, RoutingResult } from "../models/Shipment";
import { RoutingStrategy, CheapestCostStrategy } from "../strategies/RoutingStrategy";
import { ShipmentObserver } from "../observers/ShipmentObserver";
import { NoEligibleCarrierError } from "../exceptions/NoEligibleCarrierError";

const PREMIUM_THRESHOLD_INR = 100_000;

export class RoutingEngine {
  private carriers: Carrier[] = [];
  private observers: ShipmentObserver[] = [];
  private defaultStrategy: RoutingStrategy;

  constructor(defaultStrategy: RoutingStrategy = new CheapestCostStrategy()) {
    this.defaultStrategy = defaultStrategy;
  }

  // Register a carrier — OCP: add carriers without touching engine logic
  registerCarrier(carrier: Carrier): this {
    this.carriers.push(carrier);
    return this;
  }

  // Subscribe an observer — Observer pattern
  subscribe(observer: ShipmentObserver): this {
    this.observers.push(observer);
    return this;
  }

  route(shipment: Shipment, strategyOverride?: RoutingStrategy): RoutingResult {
    const eligible = this.carriers.filter((c) => c.isEligible(shipment));

    if (eligible.length === 0) {
      throw new NoEligibleCarrierError(shipment.id);
    }

    // Extension: auto-switch to fastest strategy for premium shipments
    const strategy =
      strategyOverride ??
      (shipment.declaredValueInr > PREMIUM_THRESHOLD_INR
        ? this.getPremiumStrategy()
        : this.defaultStrategy);

    const selected = strategy.selectCarrier(eligible, shipment);

    const result: RoutingResult = {
      shipment,
      carrierName: selected.name,
      costInr: selected.calculateCost(shipment),
      estimatedDays: selected.estimateDeliveryDays(shipment),
    };

    this.notifyObservers(result);
    return result;
  }

  private getPremiumStrategy(): RoutingStrategy {
    // Lazy-import to avoid circular deps; strategy is still swappable
    const { FastestDeliveryStrategy } = require("../strategies/RoutingStrategy");
    return new FastestDeliveryStrategy();
  }

  private notifyObservers(result: RoutingResult): void {
    this.observers.forEach((o) => o.onShipmentRouted(result));
  }
}
