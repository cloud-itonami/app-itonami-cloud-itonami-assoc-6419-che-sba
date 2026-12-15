export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-che-sba" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sbaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419CheSb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Swiss Bankers Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Swiss Bankers Association (SBA) industry self-regulatory rule catalog aligned to ISIC 6419, governing banking-sector compliance facts, association membership, and audit-ledger traceab" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sba-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SbaRegulatoryRule": "entityId",
  "SbaMemberBank": "entityId",
  "ComplianceFact": "entityId",
  "AuditLedgerEntry": "entityId",
  "IsonamiPeerAssociation": "entityId",
  "RuleHarmonizationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-sba-rule": {
    "objectType": "SbaRegulatoryRule",
    "primaryKey": "entityId"
  },
  "register-member-bank": {
    "objectType": "SbaMemberBank",
    "primaryKey": "entityId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "sync-peer-association-rules": {
    "objectType": "IsonamiPeerAssociation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
