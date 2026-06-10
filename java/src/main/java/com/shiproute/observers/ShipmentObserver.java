package com.shiproute.observers;

import com.shiproute.models.RoutingResult;

public interface ShipmentObserver {
    void onShipmentRouted(RoutingResult result);
}
