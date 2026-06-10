package com.shiproute.exceptions;

public class NoEligibleCarrierException extends RuntimeException {
    public NoEligibleCarrierException(String shipmentId) {
        super(String.format(
            "No eligible carrier found for shipment \"%s\". " +
            "Check weight, cargo type, and distance constraints.", shipmentId));
    }
}
