package com.shiproute.observers;

import com.shiproute.models.RoutingResult;

public class EmailNotifier implements ShipmentObserver {
    @Override
    public void onShipmentRouted(RoutingResult result) {
        System.out.printf("[EMAIL] Sending confirmation for \"%s\" (%s → %s) via %s.%n",
                result.getShipment().getId(),
                result.getShipment().getOrigin(),
                result.getShipment().getDestination(),
                result.getCarrierName());
    }
}
