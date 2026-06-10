package com.shiproute.carriers;

import com.shiproute.models.CargoType;
import com.shiproute.models.Shipment;

public class RoadCarrier implements Carrier {
    @Override public String getName() { return "Road"; }

    @Override public boolean isEligible(Shipment s) { return s.getWeightKg() <= 500; }

    @Override public double calculateCost(Shipment s) {
        return 10 * s.getWeightKg() + 2 * s.getDistanceKm();
    }

    @Override public int estimateDeliveryDays(Shipment s) {
        return (int) Math.ceil(s.getDistanceKm() / 500.0);
    }
}
