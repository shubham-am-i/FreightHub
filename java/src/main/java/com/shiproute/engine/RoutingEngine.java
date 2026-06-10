package com.shiproute.engine;

import com.shiproute.carriers.Carrier;
import com.shiproute.exceptions.NoEligibleCarrierException;
import com.shiproute.models.RoutingResult;
import com.shiproute.models.Shipment;
import com.shiproute.observers.ShipmentObserver;
import com.shiproute.strategies.CheapestCostStrategy;
import com.shiproute.strategies.FastestDeliveryStrategy;
import com.shiproute.strategies.RoutingStrategy;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class RoutingEngine {
    private static final double PREMIUM_THRESHOLD_INR = 100_000;

    private final List<Carrier> carriers = new ArrayList<>();
    private final List<ShipmentObserver> observers = new ArrayList<>();
    private final RoutingStrategy defaultStrategy;

    public RoutingEngine() {
        this.defaultStrategy = new CheapestCostStrategy();
    }

    public RoutingEngine(RoutingStrategy defaultStrategy) {
        this.defaultStrategy = defaultStrategy;
    }

    public RoutingEngine registerCarrier(Carrier carrier) {
        carriers.add(carrier);
        return this;
    }

    public RoutingEngine subscribe(ShipmentObserver observer) {
        observers.add(observer);
        return this;
    }

    public RoutingResult route(Shipment shipment) {
        return route(shipment, null);
    }

    public RoutingResult route(Shipment shipment, RoutingStrategy strategyOverride) {
        List<Carrier> eligible = carriers.stream()
                .filter(c -> c.isEligible(shipment))
                .collect(Collectors.toList());

        if (eligible.isEmpty()) {
            throw new NoEligibleCarrierException(shipment.getId());
        }

        RoutingStrategy strategy = strategyOverride != null
                ? strategyOverride
                : (shipment.getDeclaredValueInr() > PREMIUM_THRESHOLD_INR
                    ? new FastestDeliveryStrategy()
                    : defaultStrategy);

        Carrier selected = strategy.selectCarrier(eligible, shipment);

        RoutingResult result = new RoutingResult(
                shipment,
                selected.getName(),
                selected.calculateCost(shipment),
                selected.estimateDeliveryDays(shipment)
        );

        observers.forEach(o -> o.onShipmentRouted(result));
        return result;
    }
}
