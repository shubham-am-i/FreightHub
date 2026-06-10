package com.shiproute.models;

public class RoutingResult {
    private final Shipment shipment;
    private final String carrierName;
    private final double costInr;
    private final int estimatedDays;

    public RoutingResult(Shipment shipment, String carrierName, double costInr, int estimatedDays) {
        this.shipment = shipment;
        this.carrierName = carrierName;
        this.costInr = costInr;
        this.estimatedDays = estimatedDays;
    }

    public Shipment getShipment() { return shipment; }
    public String getCarrierName() { return carrierName; }
    public double getCostInr() { return costInr; }
    public int getEstimatedDays() { return estimatedDays; }
}
