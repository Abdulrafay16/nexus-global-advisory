/**
 * Structured Data for Nexus Global Advisory
 * Separates regional hub datasets and executive report abstracts from UI logic.
 */

const REGIONAL_HUBS = {
  emea: {
    badge: "EMEA HEADQUARTERS",
    title: "London & Dubai Financial Corridors",
    description:
      "Advising sovereign wealth funds, European industrials, and GCC conglomerates on cross-border capital allocation and energy transition.",
    highlights: [
      "180+ Senior Advisors across UK, UAE, Germany, and Saudi Arabia",
      "Dedicated EU AI Act & Cross-Border Regulatory Desk",
      "Direct access to institutional co-investment partners"
    ],
    partner: "Eleanor Vance-Sterling",
    sectors: "FinTech, Clean Energy, Sovereign Capital",
    email: "emea-desk@nexusglobal.example"
  },
  americas: {
    badge: "AMERICAS HUB",
    title: "New York, Toronto & Sao Paulo",
    description:
      "Supporting Fortune 500 boards with cross-border M&A execution, nearshoring supply chains, and enterprise AI modernization.",
    highlights: [
      "210+ Strategy & Transaction Specialists across North & Latin America",
      "USMCA Nearshoring & Industrial Realignment Practice",
      "End-to-end CFIUS and cross-border regulatory clearance support"
    ],
    partner: "Marcus Thorne, CFA",
    sectors: "Enterprise Software, Advanced Manufacturing, Healthcare",
    email: "americas-desk@nexusglobal.example"
  },
  apac: {
    badge: "ASIA-PACIFIC HUB",
    title: "Singapore, Tokyo & Seoul",
    description:
      "Guiding multinational expansions across ASEAN high-growth economies, semiconductor corridors, and digital infrastructure.",
    highlights: [
      "150+ Cross-Border Specialists across 11 APAC jurisdictions",
      "ASEAN Market Entry & Joint-Venture Structuring Desk",
      "Regional Supply Chain Resilience & Port Logistics Modeling"
    ],
    partner: "Kenji Takahashi",
    sectors: "Semiconductors, Digital Commerce, Logistics",
    email: "apac-desk@nexusglobal.example"
  }
};

const EXECUTIVE_REPORTS = {
  "Sovereign AI Regulations 2026":
    "As jurisdictions enforce strict data localization and algorithmic accountability mandates in 2026, multinational enterprises must adopt federated AI governance. This briefing outlines our three-tier compliance architecture deployed across 14 global financial institutions.",
  "Multi-Polar Trade Corridors":
    "Global trade flows are increasingly structured around regionalized industrial alliances. Our Q4 2026 econometric study analyzes how dual-shore manufacturing and multi-currency treasury hubs protect operating margins by 320–480 bps."
};
