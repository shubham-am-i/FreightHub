package com.shiproute.carriers;

import com.shiproute.models.Shipment;

public class SeaCarrier implements Carrier {
    @Override public String getName() { return "Sea"; }

    @Override public boolean isEligible(Shipment s) { return s.getWeightKg() > 100; }

    @Override public double calculateCost(Shipment s) {
        return 5 * s.getWeightKg() + 1 * s.getDistanceKm();
    }

    @Override public int estimateDeliveryDays(Shipment s) {
        return (int) Math.ceil(s.getDistanceKm() / 300.0);
    }
}
