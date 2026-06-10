import sys
import os

sys.path.insert(0, os.path.dirname(__file__))

from models import Shipment, CargoType
from carriers import RoadCarrier, AirCarrier, SeaCarrier, ExpressAirCarrier
from strategies import CheapestCostStrategy
from observers import ConsoleLogger, EmailNotifier
from engine import RoutingEngine, NoEligibleCarrierError


def main():
    engine = (
        RoutingEngine(CheapestCostStrategy())
        .register_carrier(RoadCarrier())
        .register_carrier(AirCarrier())
        .register_carrier(SeaCarrier())
        .register_carrier(ExpressAirCarrier())
        .subscribe(ConsoleLogger())
        .subscribe(EmailNotifier())
    )

    shipments = [
        Shipment("SHP-001", "Mumbai", "Delhi", 200, CargoType.STANDARD, 40_000, 1400),
        Shipment("SHP-002", "Delhi", "Chennai", 600, CargoType.HAZARDOUS, 80_000, 2200),
        Shipment("SHP-003", "Mumbai", "London", 300, CargoType.FRAGILE, 1_50_000, 7200),
    ]

    print("=== ShipRoute — Freight Routing Engine ===\n")

    for shipment in shipments:
        try:
            result = engine.route(shipment)
            print(f"  → Carrier: {result.carrier_name} | Cost: ₹{result.cost_inr:,.0f} | ETA: {result.estimated_days} day(s)\n")
        except NoEligibleCarrierError as e:
            print(f"  ✗ {e}\n")


if __name__ == "__main__":
    main()
