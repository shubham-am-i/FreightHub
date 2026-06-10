from typing import List, Optional
from models import Shipment, RoutingResult
from carriers import Carrier
from strategies import RoutingStrategy, CheapestCostStrategy, FastestDeliveryStrategy
from observers import ShipmentObserver

PREMIUM_THRESHOLD_INR = 100_000


class NoEligibleCarrierError(Exception):
    def __init__(self, shipment_id: str):
        super().__init__(
            f'No eligible carrier found for shipment "{shipment_id}". '
            f'Check weight, cargo type, and distance constraints.'
        )


class RoutingEngine:
    def __init__(self, default_strategy: Optional[RoutingStrategy] = None):
        self._carriers: List[Carrier] = []
        self._observers: List[ShipmentObserver] = []
        self._default_strategy = default_strategy or CheapestCostStrategy()

    def register_carrier(self, carrier: Carrier) -> "RoutingEngine":
        self._carriers.append(carrier)
        return self

    def subscribe(self, observer: ShipmentObserver) -> "RoutingEngine":
        self._observers.append(observer)
        return self

    def route(self, shipment: Shipment, strategy_override: Optional[RoutingStrategy] = None) -> RoutingResult:
        eligible = [c for c in self._carriers if c.is_eligible(shipment)]

        if not eligible:
            raise NoEligibleCarrierError(shipment.id)

        strategy = strategy_override or (
            FastestDeliveryStrategy()
            if shipment.declared_value_inr > PREMIUM_THRESHOLD_INR
            else self._default_strategy
        )

        selected = strategy.select_carrier(eligible, shipment)

        result = RoutingResult(
            shipment=shipment,
            carrier_name=selected.name,
            cost_inr=selected.calculate_cost(shipment),
            estimated_days=selected.estimate_delivery_days(shipment),
        )

        for observer in self._observers:
            observer.on_shipment_routed(result)

        return result
