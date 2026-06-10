import math
from abc import ABC, abstractmethod
from models import Shipment, CargoType


class Carrier(ABC):
    """Interface for all carriers — ISP: only methods relevant to routing."""

    @property
    @abstractmethod
    def name(self) -> str: ...

    @abstractmethod
    def is_eligible(self, shipment: Shipment) -> bool: ...

    @abstractmethod
    def calculate_cost(self, shipment: Shipment) -> float: ...

    @abstractmethod
    def estimate_delivery_days(self, shipment: Shipment) -> int: ...


class RoadCarrier(Carrier):
    @property
    def name(self) -> str:
        return "Road"

    def is_eligible(self, shipment: Shipment) -> bool:
        return shipment.weight_kg <= 500

    def calculate_cost(self, shipment: Shipment) -> float:
        return 10 * shipment.weight_kg + 2 * shipment.distance_km

    def estimate_delivery_days(self, shipment: Shipment) -> int:
        return math.ceil(shipment.distance_km / 500)


class AirCarrier(Carrier):
    @property
    def name(self) -> str:
        return "Air"

    def is_eligible(self, shipment: Shipment) -> bool:
        return shipment.cargo_type != CargoType.HAZARDOUS

    def calculate_cost(self, shipment: Shipment) -> float:
        return 50 * shipment.weight_kg + 5 * shipment.distance_km

    def estimate_delivery_days(self, shipment: Shipment) -> int:
        return max(1, math.ceil(shipment.distance_km / 2000))


class SeaCarrier(Carrier):
    @property
    def name(self) -> str:
        return "Sea"

    def is_eligible(self, shipment: Shipment) -> bool:
        return shipment.weight_kg > 100

    def calculate_cost(self, shipment: Shipment) -> float:
        return 5 * shipment.weight_kg + 1 * shipment.distance_km

    def estimate_delivery_days(self, shipment: Shipment) -> int:
        return math.ceil(shipment.distance_km / 300)


# Extension: new carrier added without modifying any existing class — OCP
class ExpressAirCarrier(Carrier):
    @property
    def name(self) -> str:
        return "ExpressAir"

    def is_eligible(self, shipment: Shipment) -> bool:
        return shipment.cargo_type != CargoType.HAZARDOUS

    def calculate_cost(self, shipment: Shipment) -> float:
        return 80 * shipment.weight_kg + 5 * shipment.distance_km

    def estimate_delivery_days(self, shipment: Shipment) -> int:
        return max(1, math.ceil(shipment.distance_km / 4000))
