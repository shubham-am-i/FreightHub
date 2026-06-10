from abc import ABC, abstractmethod
from models import RoutingResult


class ShipmentObserver(ABC):
    """Observer interface — decouples notification from routing logic."""

    @abstractmethod
    def on_shipment_routed(self, result: RoutingResult) -> None: ...


class ConsoleLogger(ShipmentObserver):
    def on_shipment_routed(self, result: RoutingResult) -> None:
        print(
            f"[LOG]   Shipment \"{result.shipment.id}\" routed → "
            f"{result.carrier_name} | "
            f"Cost: ₹{result.cost_inr:,.0f} | "
            f"ETA: {result.estimated_days} day(s)"
        )


class EmailNotifier(ShipmentObserver):
    def on_shipment_routed(self, result: RoutingResult) -> None:
        print(
            f"[EMAIL] Sending confirmation for \"{result.shipment.id}\" "
            f"({result.shipment.origin} → {result.shipment.destination}) "
            f"via {result.carrier_name}."
        )
