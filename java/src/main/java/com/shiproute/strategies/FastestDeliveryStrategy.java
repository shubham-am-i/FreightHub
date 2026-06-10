package com.shiproute.strategies;

import com.shiproute.carriers.Carrier;
import com.shiproute.models.Shipment;
import java.util.Comparator;
import java.util.List;

public class FastestDeliveryStrategy implements RoutingStrategy {
    @Override
    public Carrier selectCarrier(List<Carrier> eligible, Shipment shipment) {
        return eligible.stream()
                .min(Comparator.comparingInt(c -> c.estimateDeliveryDays(shipment)))
                .orElseThrow();
    }
}
