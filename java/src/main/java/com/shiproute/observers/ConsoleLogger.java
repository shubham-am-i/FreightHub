package com.shiproute.observers;

import com.shiproute.models.RoutingResult;
import java.text.NumberFormat;
import java.util.Locale;

public class ConsoleLogger implements ShipmentObserver {
    @Override
    public void onShipmentRouted(RoutingResult result) {
        String cost = NumberFormat.getNumberInstance(new Locale("en", "IN"))
                .format((long) result.getCostInr());
        System.out.printf("[LOG]   Shipment \"%s\" routed → %s | Cost: ₹%s | ETA: %d day(s)%n",
                result.getShipment().getId(),
                result.getCarrierName(),
                cost,
                result.getEstimatedDays());
    }
}
