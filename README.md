# ShipRoute — Freight Routing Engine

A clean-code implementation of a freight shipment routing system, demonstrating **Strategy**, **Observer**, and **Factory** design patterns alongside **SOLID principles**. Available in TypeScript, Python, and Java.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Design Patterns Used](#design-patterns-used)
- [Project Structure](#project-structure)
- [Step-by-Step Solution Walkthrough](#step-by-step-solution-walkthrough)
- [Running the Code](#running-the-code)
- [Sample Output](#sample-output)

---

## Problem Statement

**FreightHub** is a SaaS logistics platform that routes shipments to carriers based on shipment characteristics and business rules.

### Entities

A **Shipment** has:
- `id`, `origin`, `destination`
- `weightKg` — weight in kilograms
- `cargoType` — one of `STANDARD`, `FRAGILE`, `HAZARDOUS`
- `declaredValueInr` — declared monetary value in ₹
- `distanceKm` — distance between origin and destination

### Available Carriers

| Carrier | Eligible When | Cost Formula | Delivery |
|---------|--------------|--------------|----------|
| Road | weight ≤ 500 kg | ₹10×weight + ₹2×distance | ceil(distance / 500) days |
| Air | cargo ≠ HAZARDOUS | ₹50×weight + ₹5×distance | ceil(distance / 2000) days, min 1 |
| Sea | weight > 100 kg | ₹5×weight + ₹1×distance | ceil(distance / 300) days |

### Core Requirements

1. Model a `Shipment` with the fields above.
2. Implement all three carriers with eligibility checks, cost, and delivery time logic.
3. Build a `RoutingEngine` that selects the **cheapest eligible carrier** by default.
4. Notify observers (a logger, an email notifier) whenever a shipment is routed — without coupling them to the engine.
5. Throw a meaningful error when no carrier is eligible.

### Extension (added mid-session)

- **Premium shipments** (declared value > ₹1,00,000): switch routing strategy to **fastest carrier**.
- **ExpressAir** carrier: like Air but costs ₹80/kg and delivers at twice the speed. Must be added **without modifying existing carriers**.

### Sample Input

```
SHP-001: Mumbai → Delhi     | 200 kg | STANDARD  | ₹40,000   | 1,400 km
SHP-002: Delhi → Chennai    | 600 kg | HAZARDOUS | ₹80,000   | 2,200 km
SHP-003: Mumbai → London    | 300 kg | FRAGILE   | ₹1,50,000 | 7,200 km
```

### Expected Output

```
SHP-001 → Sea       | Cost: ₹2,400   | ETA: 5 days   (cheapest — Sea beats Road on cost)
SHP-002 → Sea       | Cost: ₹5,200   | ETA: 8 days   (only eligible — 600kg HAZARDOUS)
SHP-003 → ExpressAir| Cost: ₹60,000  | ETA: 2 days   (premium → fastest strategy)
```

> **Note on SHP-001:** Sea (₹5×200 + ₹1×1400 = **₹2,400**) is cheaper than Road (₹10×200 + ₹2×1400 = **₹4,800**), so the cheapest strategy correctly picks Sea.

---

## Design Patterns Used

### 1. Strategy Pattern — `RoutingStrategy`

The routing algorithm (cheapest vs fastest) is extracted into a swappable strategy interface. The `RoutingEngine` holds a reference to the active strategy and delegates selection to it.

```
RoutingStrategy (interface)
├── CheapestCostStrategy   ← default
└── FastestDeliveryStrategy ← used for premium shipments
```

**Why it matters for the extension:** Switching from cheapest to fastest for premium shipments required zero changes to `RoutingEngine` logic — just a different strategy instance.

### 2. Observer Pattern — `ShipmentObserver`

After routing, the engine notifies all registered observers. Observers are decoupled from the engine — the engine doesn't know or care whether it's logging, emailing, or doing something else.

```
ShipmentObserver (interface)
├── ConsoleLogger    ← prints routing result
└── EmailNotifier    ← simulates sending confirmation
```

### 3. Open/Closed Principle (OCP)

Adding `ExpressAirCarrier` required creating **one new file** only. No existing carrier, engine, or strategy was modified. The engine works with the `Carrier` interface — it doesn't care about concrete types.

### 4. Single Responsibility Principle (SRP)

| Class | Responsibility |
|-------|---------------|
| `Carrier` implementations | Eligibility, cost, delivery time |
| `RoutingStrategy` | Which carrier to pick |
| `RoutingEngine` | Orchestration only |
| `ShipmentObserver` | Notification only |

---

## Project Structure

```
shiproute/
├── typescript/
│   ├── src/
│   │   ├── models/         Shipment, RoutingResult
│   │   ├── carriers/       Carrier interface + 4 implementations
│   │   ├── strategies/     CheapestCostStrategy, FastestDeliveryStrategy
│   │   ├── observers/      ConsoleLogger, EmailNotifier
│   │   ├── engine/         RoutingEngine
│   │   ├── exceptions/     NoEligibleCarrierError
│   │   └── index.ts        Driver / entry point
│   ├── package.json
│   └── tsconfig.json
│
├── python/
│   └── src/
│       ├── models.py       Shipment, RoutingResult, CargoType
│       ├── carriers.py     Carrier ABC + 4 implementations
│       ├── strategies.py   RoutingStrategy ABC + 2 implementations
│       ├── observers.py    ShipmentObserver ABC + 2 implementations
│       ├── engine.py       RoutingEngine + NoEligibleCarrierError
│       └── main.py         Driver / entry point
│
└── java/
    └── src/main/java/com/shiproute/
        ├── models/         Shipment, RoutingResult, CargoType
        ├── carriers/       Carrier interface + 4 implementations
        ├── strategies/     RoutingStrategy + 2 implementations
        ├── observers/      ShipmentObserver + 2 implementations
        ├── engine/         RoutingEngine
        ├── exceptions/     NoEligibleCarrierException
        └── Main.java       Driver / entry point
```

---

## Step-by-Step Solution Walkthrough

This section explains how to think through and build the solution from scratch.

### Step 1 — Model the domain

Start with the data. Before any logic, define what a `Shipment` looks like. Use an enum for `CargoType` — it prevents invalid string values and makes intent clear.

```
Shipment { id, origin, destination, weightKg, cargoType, declaredValueInr, distanceKm }
CargoType { STANDARD, FRAGILE, HAZARDOUS }
```

Ask yourself: what does routing *produce*? A `RoutingResult` — the selected carrier name, cost, and ETA.

### Step 2 — Define the Carrier interface

Before writing `RoadCarrier`, ask: what does *any* carrier need to do?
- Tell you if it can handle a shipment (`isEligible`)
- Calculate a cost (`calculateCost`)
- Estimate delivery time (`estimateDeliveryDays`)

This becomes your `Carrier` interface. Now all three concrete carriers implement the same contract.

### Step 3 — Implement the three carriers

Each carrier is a small, focused class. The rules are given — translate them directly:

```
RoadCarrier.isEligible  →  weight <= 500
RoadCarrier.calculateCost  →  10 × weight + 2 × distance
RoadCarrier.estimateDeliveryDays  →  ceil(distance / 500)
```

Do the same for Air and Sea. At this point, each carrier can be tested independently.

### Step 4 — Build the RoutingEngine (naive version first)

Start simple: collect all eligible carriers, pick the cheapest one.

```
eligible = carriers.filter(c => c.isEligible(shipment))
if empty → throw NoEligibleCarrierError
selected = min(eligible, by cost)
```

This works — but the selection logic is hardcoded inside the engine. When the extension arrives ("use fastest for premium"), you'd have to add an `if` block. That's the smell that motivates Strategy pattern.

### Step 5 — Extract the Strategy pattern

Move the "pick from eligible carriers" logic into a separate interface. Now `RoutingEngine` just calls `strategy.selectCarrier(eligible, shipment)`. The engine doesn't care *how* it picks — that's the strategy's job.

Benefit: swapping cheapest → fastest for premium shipments means providing a different strategy instance, not touching engine code.

### Step 6 — Add the Observer pattern

After routing, the engine needs to "tell someone". Avoid this:

```
// Bad — engine knows too much
logger.log(result)
emailService.send(result)
slackBot.notify(result)  // every new notifier = engine change
```

Instead, define a `ShipmentObserver` interface with `onShipmentRouted(result)`. The engine holds a list of observers and calls each one. Adding a new notifier = one new class, zero engine changes.

### Step 7 — Handle the extension (ExpressAir + premium strategy)

With the patterns in place, the extension is straightforward:

1. Create `ExpressAirCarrier` implementing `Carrier`. No existing file touched.
2. In `RoutingEngine.route()`, check if `declaredValueInr > 100_000` → use `FastestDeliveryStrategy`. This is the only engine change, and it's a single conditional.

This is OCP in action: the system is **open for extension** (new carrier, new strategy) but **closed for modification** (existing carriers untouched).

---

## Running the Code

### TypeScript

**Requirements:** Node.js 18+, npm

```bash
cd typescript
npm install
npm run dev          # run with ts-node (no build step)
# or
npm run build        # compile to dist/
npm start            # run compiled output
```

### Python

**Requirements:** Python 3.10+

```bash
cd python/src
python main.py
```

No dependencies required — uses only Python standard library.

### Java

**Requirements:** JDK 17+

```bash
cd java

# Compile
find src -name "*.java" | xargs javac -d out

# Run
java -cp out com.shiproute.Main
```

Or using an IDE: open the `java/` folder, mark `src/main/java` as Sources Root, and run `Main.java`.

---

## Sample Output

```
=== ShipRoute — Freight Routing Engine ===

[LOG]   Shipment "SHP-001" routed → Sea | Cost: ₹2,400 | ETA: 5 day(s)
[EMAIL] Sending confirmation for "SHP-001" (Mumbai → Delhi) via Sea.
  → Carrier: Sea | Cost: ₹2,400 | ETA: 5 day(s)

[LOG]   Shipment "SHP-002" routed → Sea | Cost: ₹5,200 | ETA: 8 day(s)
[EMAIL] Sending confirmation for "SHP-002" (Delhi → Chennai) via Sea.
  → Carrier: Sea | Cost: ₹5,200 | ETA: 8 day(s)

[LOG]   Shipment "SHP-003" routed → ExpressAir | Cost: ₹60,000 | ETA: 2 day(s)
[EMAIL] Sending confirmation for "SHP-003" (Mumbai → London) via ExpressAir.
  → Carrier: ExpressAir | Cost: ₹60,000 | ETA: 2 day(s)
```

---

## Key Things to Notice

- **SHP-002** (HAZARDOUS, 600 kg): Road is ineligible (weight), Air is ineligible (hazardous) → only Sea qualifies.
- **SHP-003** (₹1,50,000): premium threshold triggers fastest strategy → ExpressAir wins over Air despite higher cost.
- Adding `ExpressAirCarrier` required **one new file only**. No existing code was modified.
