# @n8n-dev/n8n-nodes-corrently

![corrently Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-corrently.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-corrently)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing corrently API integrations by hand.**

Every time you connect n8n to corrently, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to corrently took 5 minutes, not half a day?**

This node gives you **12+ resources** out of the box: **Stromkonto Ledger**, **Green Power Index Grunstrom Index**, **Dispatch Green Energy Distribution API**, **Metering Decorator**, **Tariff Price API**, and 7 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-corrently
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-corrently`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **corrently API** → paste your API key
3. Drag the **corrently** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Stromkonto Ledger</b> (5 operations)</summary>

- Get Balances
- Get Selectable Choices for customer
- Post Login via Mail
- Post Prepare Transaction
- Post Register new Stromkonto

</details>

<details>
<summary><b>Green Power Index Grunstrom Index</b> (4 operations)</summary>

- Get best hour with most regional green energy in a given timeframe
- Get Dispatch Green Energy Distribution Schedule
- Get Marketdata
- Get Prediction

</details>

<details>
<summary><b>Dispatch Green Energy Distribution API</b> (1 operations)</summary>

- Get Dispatch Green Energy Distribution Schedule

</details>

<details>
<summary><b>Metering Decorator</b> (2 operations)</summary>

- Get Meter Reading
- Post Meter Reading

</details>

<details>
<summary><b>Tariff Price API</b> (2 operations)</summary>

- Get Energy Tariff price components
- Get Energy Tariff information

</details>

<details>
<summary><b>Wi M Wechselprozesse Im Messwesen Strom Status API</b> (1 operations)</summary>

- Get WiM Proess Informtion

</details>

<details>
<summary><b>Smart Home</b> (1 operations)</summary>

- Get best hour with most regional green energy in a given timeframe

</details>

<details>
<summary><b>Open METER</b> (3 operations)</summary>

- Get Public shared smart meters installed in Germany and available for subservices and exploration
- Get Public shared smart meters installed in Germany and available for subservices and exploration
- Get Public shared smart meters installed in Germany and available for subservices and exploration

</details>

<details>
<summary><b>Easee</b> (1 operations)</summary>

- Get Returns lastSession info for all easee wallboxes chargers given user has access to

</details>

<details>
<summary><b>OCPP</b> (1 operations)</summary>

- Get Last Session Info

</details>

<details>
<summary><b>Strom Quittung</b> (7 operations)</summary>

- Post Finishs a collection of data and finalizes receipt Use this method after collecting all data via quittung prepare
- Post Create a receipt for an energy delivery only valid in Germany
- Post Allows to collect data with several requests or a single for a receipt
- Post Retrieve TSE Technische Sicherheitseinrichtung Data for a given receipt Strom Quittung
- Post Retrieve TSE Technische Sicherheitseinrichtung raw data only for a given receipt Strom Quittung
- Post Retrieve TSE Technische Sicherheitseinrichtung Signature only for a given receipt Strom Quittung
- Get Retrieve Zugferd XML for a given receipt Strom Quittung

</details>

<details>
<summary><b>TSE</b> (4 operations)</summary>

- Post Retrieve TSE Technische Sicherheitseinrichtung Data for a given receipt Strom Quittung
- Post Retrieve TSE Technische Sicherheitseinrichtung raw data only for a given receipt Strom Quittung
- Post Retrieve TSE Technische Sicherheitseinrichtung Signature only for a given receipt Strom Quittung
- Get Retrieve Zugferd XML for a given receipt Strom Quittung

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from corrently docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official corrently OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **corrently** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the corrently API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
