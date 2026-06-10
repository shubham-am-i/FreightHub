package com.shiproute.carriers;

import com.shiproute.models.Shipment;

public interface Carrier {
    String getName();
    boolean isEligible(Shipment shipment);
    double calculateCost(Shipment shipment);
    int estimateDeliveryDays(Shipment shipment);
}
