package com.shiproute.strategies;

import com.shiproute.carriers.Carrier;
import com.shiproute.models.Shipment;
import java.util.List;

public interface RoutingStrategy {
    Carrier selectCarrier(List<Carrier> eligible, Shipment shipment);
}
