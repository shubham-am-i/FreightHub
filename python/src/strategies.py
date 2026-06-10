from abc import ABC, abstractmethod
from typing import List
from models import Shipment
from carriers import Carrier


class RoutingStrategy(ABC):
    """Strategy interface — makes routing algorithm swappable."""

    @abstractmethod
    def select_carrier(self, eligible: List[Carrier], shipment: Shipment) -> Carrier: ...


class CheapestCostStrategy(RoutingStrategy):
    def select_carrier(self, eligible: List[Carrier], shipment: Shipment) -> Carrier:
        return min(eligible, key=lambda c: c.calculate_cost(shipment))


class FastestDeliveryStrategy(RoutingStrategy):
    def select_carrier(self, eligible: List[Carrier], shipment: Shipment) -> Carrier:
        return min(eligible, key=lambda c: c.estimate_delivery_days(shipment))
