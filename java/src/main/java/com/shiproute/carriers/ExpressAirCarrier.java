package com.shiproute.carriers;

import com.shiproute.models.CargoType;
import com.shiproute.models.Shipment;

// Extension: plugged in without modifying any existing carrier — OCP
public class ExpressAirCarrier implements Carrier {
    @Override public String getName() { return "ExpressAir"; }

    @Override public boolean isEligible(Shipment s) {
        return s.getCargoType() != CargoType.HAZARDOUS;
    }

    @Override public double calculateCost(Shipment s) {
        return 80 * s.getWeightKg() + 5 * s.getDistanceKm();
    }

    @Override public int estimateDeliveryDays(Shipment s) {
        return Math.max(1, (int) Math.ceil(s.getDistanceKm() / 4000.0));
    }
}
