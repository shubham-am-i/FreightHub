package com.shiproute.carriers;

import com.shiproute.models.CargoType;
import com.shiproute.models.Shipment;

public class AirCarrier implements Carrier {
    @Override public String getName() { return "Air"; }

    @Override public boolean isEligible(Shipment s) {
        return s.getCargoType() != CargoType.HAZARDOUS;
    }

    @Override public double calculateCost(Shipment s) {
        return 50 * s.getWeightKg() + 5 * s.getDistanceKm();
    }

    @Override public int estimateDeliveryDays(Shipment s) {
        return Math.max(1, (int) Math.ceil(s.getDistanceKm() / 2000.0));
    }
}
