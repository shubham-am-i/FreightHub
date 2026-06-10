package com.shiproute;

import com.shiproute.carriers.*;
import com.shiproute.engine.RoutingEngine;
import com.shiproute.exceptions.NoEligibleCarrierException;
import com.shiproute.models.*;
import com.shiproute.observers.ConsoleLogger;
import com.shiproute.observers.EmailNotifier;
import com.shiproute.strategies.CheapestCostStrategy;

import java.util.List;

public class Main {
    public static void main(String[] args) {
        RoutingEngine engine = new RoutingEngine(new CheapestCostStrategy())
                .registerCarrier(new RoadCarrier())
                .registerCarrier(new AirCarrier())
                .registerCarrier(new SeaCarrier())
                .registerCarrier(new ExpressAirCarrier())
                .subscribe(new ConsoleLogger())
                .subscribe(new EmailNotifier());

        List<Shipment> shipments = List.of(
                new Shipment("SHP-001", "Mumbai", "Delhi", 200, CargoType.STANDARD, 40_000, 1400),
                new Shipment("SHP-002", "Delhi", "Chennai", 600, CargoType.HAZARDOUS, 80_000, 2200),
                new Shipment("SHP-003", "Mumbai", "London", 300, CargoType.FRAGILE, 1_50_000, 7200)
        );

        System.out.println("=== ShipRoute — Freight Routing Engine ===\n");

        for (Shipment shipment : shipments) {
            try {
                RoutingResult result = engine.route(shipment);
                System.out.printf("  → Carrier: %s | Cost: ₹%.0f | ETA: %d day(s)%n%n",
                        result.getCarrierName(), result.getCostInr(), result.getEstimatedDays());
            } catch (NoEligibleCarrierException e) {
                System.out.println("  ✗ " + e.getMessage() + "\n");
            }
        }
    }
}
