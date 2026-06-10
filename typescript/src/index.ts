import { CargoType, Shipment } from "./models/Shipment";
import { RoadCarrier } from "./carriers/RoadCarrier";
import { AirCarrier } from "./carriers/AirCarrier";
import { SeaCarrier } from "./carriers/SeaCarrier";
import { ExpressAirCarrier } from "./carriers/ExpressAirCarrier";
import { CheapestCostStrategy } from "./strategies/RoutingStrategy";
import { ConsoleLogger } from "./observers/ShipmentObserver";
import { EmailNotifier } from "./observers/ShipmentObserver";
import { RoutingEngine } from "./engine/RoutingEngine";

declare var console: {
  log: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

const engine = new RoutingEngine(new CheapestCostStrategy())
  .registerCarrier(new RoadCarrier())
  .registerCarrier(new AirCarrier())
  .registerCarrier(new SeaCarrier())
  .registerCarrier(new ExpressAirCarrier()) // extension carrier
  .subscribe(new ConsoleLogger())
  .subscribe(new EmailNotifier());

const shipments: Shipment[] = [
  {
    id: "SHP-001",
    origin: "Mumbai",
    destination: "Delhi",
    weightKg: 200,
    cargoType: CargoType.STANDARD,
    declaredValueInr: 40_000,
    distanceKm: 1400,
  },
  {
    id: "SHP-002",
    origin: "Delhi",
    destination: "Chennai",
    weightKg: 600,
    cargoType: CargoType.HAZARDOUS,
    declaredValueInr: 80_000,
    distanceKm: 2200,
  },
  {
    id: "SHP-003",
    origin: "Mumbai",
    destination: "London",
    weightKg: 300,
    cargoType: CargoType.FRAGILE,
    declaredValueInr: 1_50_000, // premium — triggers fastest strategy
    distanceKm: 7200,
  },
];

console.log("=== ShipRoute — Freight Routing Engine ===\n");

for (const shipment of shipments) {
  try {
    const result = engine.route(shipment);
    console.log(
      `  → Carrier: ${result.carrierName} | Cost: ₹${result.costInr.toLocaleString("en-IN")} | ETA: ${result.estimatedDays} day(s)\n`
    );
  } catch (err) {
    console.error(`  ✗ ${(err as Error).message}\n`);
  }
}
