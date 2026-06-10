package com.shiproute.strategies;

import com.shiproute.carriers.Carrier;
import com.shiproute.models.Shipment;
import java.util.Comparator;
import java.util.List;

public class CheapestCostStrategy implements RoutingStrategy {
    @Override
    public Carrier selectCarrier(List<Carrier> eligible, Shipment shipment) {
        return eligible.stream()
                .min(Comparator.comparingDouble(c -> c.calculateCost(shipment)))
                .orElseThrow();
    }
}
