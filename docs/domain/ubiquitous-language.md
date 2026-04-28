# Ubiquitous Language
Skin Treatment & Facial Care Domain

This document is the single source of truth for domain naming across UI, API, code, and docs.

## Core Actors

- `Expert`: The only managerial actor in the system.
- `Client`: The person receiving treatment.
- `System`: Internal engine for analysis, suggestions, and calculations.

## Domain Terms by Aggregate

- `Client`: `Client ID`, `Client Status`, `Client Timeline`, `Client Profile`
- `SkinProfile`: `Skin`, `Skin Profile`, `Skin Type`, `Skin Feature`, `Feature Intensity`, `Symptom`, `Symptom Severity`, `Skin Sensitivity`, `Skin Barrier Status`, `Skin Hydration`
- `Diagnosis`: `Condition`, `Condition ID`, `Diagnosis`, `Diagnosis Engine`, `Diagnosis Result`, `Match Percentage`, `Suggested Condition`, `Confirmed Condition`, `Condition Severity`, `Condition Duration`
- `Treatment`: `Treatment`, `Procedure`, `Device`, `Product`, `Contraindication`, `Treatment Protocol`, `Active Ingredient`
- `TreatmentPlan`: `Treatment Package`, `Session Count`, `Session Interval`, `Treatment Plan`, `Plan Status`, `Session Scenario`, `Price`, `Session Price`, `Total Price`
- `TreatmentSession`: `Session`, `Session ID`, `Session Status`, `Session Date`, `Applied Procedure`, `Before Photo`, `After Photo`, `Side Effect`, `Session Note`
- `HomeCareRoutine`: `Home Care`, `Home Care Routine`, `Home Care Step`, `Home Care Action`, `Product Recommendation`, `Compliance`, `Home Care Log`, `Client Uploaded Photo`
- `ProgressReport`: `Progress`, `Progress Report`, `Improvement Rate`, `Treatment Outcome`, `Comparison`, `Condition Progress`, `Feature Progress`, `Healing Phase`

## Architecture Terms

- `Aggregate`, `Aggregate Root`, `Command`, `Domain Event`, `Projection`, `Event Store`, `Snapshot`

## Business Rule Terms

- `Invariant`, `Eligibility`, `Risk Level`, `Treatment Readiness`, `Abort Condition`

## Forbidden Words

Use the listed replacement everywhere (code, UI copy, API naming):

- `User` -> `Client` or `Expert`
- `Record` -> `Event`
- `Package Deal` -> `Treatment Package`
- `Plan` -> `Treatment Plan`
- `Case` -> `Client`

## Usage Rules

1. One term maps to one concept.
2. Synonyms are not allowed.
3. New terms must be approved and added here first.
4. Any mismatch between implementation and this document is an architectural bug.
