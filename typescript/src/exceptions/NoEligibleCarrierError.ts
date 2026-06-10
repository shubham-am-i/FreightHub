export class NoEligibleCarrierError extends Error {
  constructor(shipmentId: string) {
    super(
      `No eligible carrier found for shipment "${shipmentId}". ` +
        `Check weight, cargo type, and distance constraints.`
    );
    this.name = "NoEligibleCarrierError";
  }
}
