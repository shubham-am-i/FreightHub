import { RoutingResult } from "../models/Shipment";

// Observer interface — decouples engine from notification logic
export interface ShipmentObserver {
  onShipmentRouted(result: RoutingResult): void;
}

// Concrete observer 1: logs to console
export class ConsoleLogger implements ShipmentObserver {
  onShipmentRouted(result: RoutingResult): void {
    console.log(
      `[LOG] Shipment "${result.shipment.id}" routed → ` +
        `${result.carrierName} | ` +
        `Cost: ₹${result.costInr.toLocaleString("en-IN")} | ` +
        `ETA: ${result.estimatedDays} day(s)`
    );
  }
}

// Concrete observer 2: simulates email notification
export class EmailNotifier implements ShipmentObserver {
  onShipmentRouted(result: RoutingResult): void {
    console.log(
      `[EMAIL] Sending confirmation for shipment "${result.shipment.id}" ` +
        `(${result.shipment.origin} → ${result.shipment.destination}) ` +
        `via ${result.carrierName}.`
    );
  }
}
