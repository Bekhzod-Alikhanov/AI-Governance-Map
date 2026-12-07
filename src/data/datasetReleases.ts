import { RELEASE_METADATA } from "./releaseMetadata";

export interface DatasetRelease {
  id: string;
  snapshotDate: string;
  releaseDate?: string;
  coverageCutoff?: string;
  statusAsOf?: string;
  status: "published" | "superseded";
  title: string;
  summary: string;
  recordsAdded: string[];
  recordsChanged: string[];
  recordsDowngradedOrRemoved: string[];
  sourceCorrections: string[];
  unresolvedManualReview: string[];
  artifacts: string[];
}

export const DATASET_RELEASES: DatasetRelease[] = [
  {
    id: "2026-05",
    snapshotDate: "2026-05-19",
    releaseDate: "2026-05-19",
    coverageCutoff: "2026-05-19",
    statusAsOf: "2026-05-19",
    status: "published",
    title: "May 2026 research snapshot",
    summary:
      "Baseline public snapshot covering countries, frontier labs, international instruments, national and subnational AI rules, typed lab exposure, source metadata, and evidence dossiers.",
    recordsAdded: [
      "Research presets, Table view, Methodology, correction links, lab exposure workbench, evidence dossiers, and source delta monitor.",
      "AI Atlas context indicators for Oxford Government AI Readiness 2025, CAIDP AI and Democratic Values 2026, UNESCO RAM Global Hub status, and Stanford Global AI Vibrancy Tool public data.",
    ],
    recordsChanged: [
      "High- and medium-priority legal/source records reviewed and softened where official sources did not support strong claims.",
    ],
    recordsDowngradedOrRemoved: [
      "Low-confidence binding claims were excluded from strong binding-law map effects.",
    ],
    sourceCorrections: [
      "Official-source host classification unified and source-audit metadata warnings cleared.",
    ],
    unresolvedManualReview: [
      "Council of Europe Treaty Office blocks scripted delta-monitor fetches and requires browser/manual review for treaty participation changes.",
    ],
    artifacts: [
      "docs/SOURCE_AUDIT_CURRENT.md",
      "docs/SOURCE_DELTA_REPORT.md",
      "docs/SOURCE_VERIFICATION_2026-05-29.md",
      "docs/AI_ATLAS_IMPORT_REVIEW.md",
      "docs/RELEASE_2026-05.md",
    ],
  },
  {
    id: "2026-06",
    snapshotDate: "2026-06-30",
    status: "superseded",
    title: "June 2026 refresh plan (superseded)",
    summary:
      "Historical plan for a June refresh. It was not published as a release and was superseded by the 17 August 2026 research release; the planned scope is retained for auditability.",
    recordsAdded: [
      "Planned: Workbench comparison coverage for obligations and exposure rows, plus stable obligation/exposure routes.",
      "Planned: AI Atlas source-family tracking for EU AI Factories, U.S. NAIRR, and UK public-sector AI procurement guidance.",
    ],
    recordsChanged: [
      "Planned: Implementation tracker expanded for UK, Italy, Slovenia, Germany, France, and Spain using existing source-backed records.",
    ],
    recordsDowngradedOrRemoved: [],
    sourceCorrections: [
      "Source-only Atlas families remain context rows until country-level normalization is reviewed.",
    ],
    unresolvedManualReview: [],
    artifacts: [
      "docs/RELEASE_2026-06.md",
      "docs/SOURCE_DELTA_REPORT.md",
      "docs/SOURCE_AUDIT_CURRENT.md",
      "docs/ROADMAP_BACKLOG_LEDGER.md",
    ],
  },
  {
    id: "2026-08-17",
    releaseDate: "2026-08-17",
    coverageCutoff: "2026-08-17",
    statusAsOf: "2026-08-17",
    snapshotDate: "2026-08-17",
    status: "published",
    title: "August 2026 reproducible research release",
    summary:
      "Citable, schema-versioned release with deterministic SHA-256 manifests, immutable release copies, source pinpoint locators, and explicit review status metadata.",
    recordsAdded: [
      "Release-level dates distinguish publication, coverage cutoff, and status currency while retaining snapshotDate for one compatibility cycle.",
      "Deterministic latest and immutable versioned manifests cover the full dataset, JSON Schema, and release package.",
    ],
    recordsChanged: [
      "Andersen v. Stability AI, Bartz v. Anthropic, and Kadrey v. Meta were narrowed to claims supported by pinpointed GovInfo court documents.",
      "EU AI Act implementation milestones and treaty-participation language were updated without changing older per-record verification dates wholesale.",
    ],
    recordsDowngradedOrRemoved: [
      "Garcia v. Character Technologies was removed because no stable primary document supported the published claim.",
      "Unsupported litigation scheduling, disposition, and party-role assertions were removed from retained records.",
    ],
    sourceCorrections: [
      "Retained federal litigation records now cite exact documents and page ranges rather than constructed case landing pages.",
      "Verification and review vocabularies now expose unverified, superseded, editorial, expert, and review-needed states without implying expert review.",
    ],
    unresolvedManualReview: [
      "Council of Europe Treaty Office participation changes require a browser/manual check when automated access is blocked.",
      "Records marked needs_review or unreviewed still require the documented second-person review step.",
      "Zenodo publication and DOI assignment remain a manual maintainer action; no DOI has been assigned in this repository.",
    ],
    artifacts: [
      "CITATION.cff",
      ".zenodo.json",
      "docs/RELEASE_2026-08.md",
      "public/data/release-manifest.json",
      "public/data/releases/2026-08-17/manifest.json",
      "public/data/releases/2026-08-17/full-dataset.json",
      "public/data/releases/2026-08-17/schema.json",
      "public/data/releases/2026-08-17/release-package.json",
    ],
  },
  {
    id: RELEASE_METADATA.releaseId,
    releaseDate: RELEASE_METADATA.releaseDate,
    coverageCutoff: RELEASE_METADATA.coverageCutoff,
    statusAsOf: RELEASE_METADATA.statusAsOf,
    snapshotDate: RELEASE_METADATA.statusAsOf,
    status: "published",
    title: "December 2026 correction release",
    summary:
      "Corrections from re-checking time-boxed official sources. Not a full refresh: coverage and status dates stay at 17 August 2026, and records re-checked on 6 December 2026 carry that date.",
    recordsAdded: [
      "Uzbekistan Law No. ZRU-1115 (AI amendments, in force 21 January 2026).",
      "Bosnia and Herzegovina ratification of the Council of Europe AI Convention (28 October 2026, after the coverage cutoff).",
    ],
    recordsChanged: [
      "Australia: Voluntary AI Safety Standard marked no longer in use; mandatory-guardrails proposal marked as not proceeding.",
      "Mexico: 2024 federal AI initiative marked as closed by the Senate, with its presentation date corrected.",
      "Kazakhstan entry-into-force date corrected to 18 January 2026.",
      "South Korea AI Basic Act status, Saudi Arabia and Oman dates, and the Dutch Clearview AI fine amount updated.",
    ],
    recordsDowngradedOrRemoved: [
      "Costa Rica Bill 23919 and the Kenya National AI Strategy were downgraded to needs_external_check because their official sources could not be reached.",
    ],
    sourceCorrections: [
      "Replaced unreachable or generic source links for Australia, Oman, and Saudi Arabia.",
    ],
    unresolvedManualReview: [
      "Costa Rica Bill 23919 and Kenya National AI Strategy need a check against their official sources, unreachable on 6 December 2026.",
      "Most records were not re-checked in this release.",
    ],
    artifacts: [
      "docs/RELEASE_2026-12.md",
      "public/data/release-manifest.json",
      "public/data/releases/2026-12-06/manifest.json",
    ],
  },
];
