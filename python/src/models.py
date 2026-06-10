from dataclasses import dataclass
from enum import Enum


class CargoType(Enum):
    STANDARD = "STANDARD"
    FRAGILE = "FRAGILE"
    HAZARDOUS = "HAZARDOUS"


@dataclass
class Shipment:
    id: str
    origin: str
    destination: str
    weight_kg: float
    cargo_type: CargoType
    declared_value_inr: float
    distance_km: float


@dataclass
class RoutingResult:
    shipment: Shipment
    carrier_name: str
    cost_inr: float
    estimated_days: int
