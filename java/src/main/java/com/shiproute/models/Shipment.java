package com.shiproute.models;

public class Shipment {
    private final String id;
    private final String origin;
    private final String destination;
    private final double weightKg;
    private final CargoType cargoType;
    private final double declaredValueInr;
    private final double distanceKm;

    public Shipment(String id, String origin, String destination,
                    double weightKg, CargoType cargoType,
                    double declaredValueInr, double distanceKm) {
        this.id = id;
        this.origin = origin;
        this.destination = destination;
        this.weightKg = weightKg;
        this.cargoType = cargoType;
        this.declaredValueInr = declaredValueInr;
        this.distanceKm = distanceKm;
    }

    public String getId() { return id; }
    public String getOrigin() { return origin; }
    public String getDestination() { return destination; }
    public double getWeightKg() { return weightKg; }
    public CargoType getCargoType() { return cargoType; }
    public double getDeclaredValueInr() { return declaredValueInr; }
    public double getDistanceKm() { return distanceKm; }
}
