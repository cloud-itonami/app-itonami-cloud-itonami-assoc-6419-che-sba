import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-che-sba under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSbaRegulatoryRule = defineObject({
  apiName: "SbaRegulatoryRule",
  displayName: "SBA Regulatory Rule",
  pluralDisplayName: "SBA Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by the Swiss Bankers Association, covering banking-sector conduct, AML, and capital adequacy topics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSbaMemberBank = defineObject({
  apiName: "SbaMemberBank",
  displayName: "SBA Member Bank",
  pluralDisplayName: "SBA Member Banks",
  description: "A Swiss or foreign bank holding membership in the Swiss Bankers Association, tracked for compliance posture and rule adherence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bankName: str(),
    iso3166Code: str(),
    membershipTier: str(),
    joinedDate: ts(),
    complianceScore: dbl(),
    isSanctioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An atomic, auditable fact about a member bank's adherence or deviation from a specific regulatory rule, forming the basis of the audit ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factHash: str(),
    factStatement: str(),
    observedAt: ts(),
    severityLevel: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the SBA audit ledger recording state transitions, rule changes, or compliance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    entryTimestamp: ts(),
    eventType: str(),
    payloadDigest: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsonamiPeerAssociation = defineObject({
  apiName: "IsonamiPeerAssociation",
  displayName: "Isonami Peer Association",
  pluralDisplayName: "Isonami Peer Associations",
  description: "A peer industry self-regulatory body in another jurisdiction aligned to the same ISIC 6419 taxonomy, enabling cross-border rule harmonization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    iso3166Code: str(),
    isicCode: str(),
    harmonizationLevel: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleHarmonizationRecord = defineObject({
  apiName: "RuleHarmonizationRecord",
  displayName: "Rule Harmonization Record",
  pluralDisplayName: "Rule Harmonization Records",
  description: "A record mapping a specific SBA rule to its counterpart in a peer association, tracking alignment gaps and shared obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    peerRuleCode: str(),
    alignmentStatus: str(),
    gapDescription: str(),
    reviewedAt: ts(),
    isSharedObligation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberBankAdheresToRule = defineLink({
  apiName: "memberBankAdheresToRule",
  one: {
    object: objSbaMemberBank,
    metadata: {
      apiName: "adheringRules",
      displayName: "adheringRules",
      pluralDisplayName: "adheringRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSbaRegulatoryRule,
    metadata: {
      apiName: "memberBanks",
      displayName: "memberBanks",
      pluralDisplayName: "memberBanks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactConcernsRule = defineLink({
  apiName: "complianceFactConcernsRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "relatedFacts",
      displayName: "relatedFacts",
      pluralDisplayName: "relatedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSbaRegulatoryRule,
    metadata: {
      apiName: "concerningFact",
      displayName: "concerningFact",
      pluralDisplayName: "concerningFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsFact = defineLink({
  apiName: "auditLedgerEntryRecordsFact",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "recordedFact",
      displayName: "recordedFact",
      pluralDisplayName: "recordedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPeerAssociationSharesRule = defineLink({
  apiName: "peerAssociationSharesRule",
  one: {
    object: objIsonamiPeerAssociation,
    metadata: {
      apiName: "sharedRules",
      displayName: "sharedRules",
      pluralDisplayName: "sharedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSbaRegulatoryRule,
    metadata: {
      apiName: "peerAssociations",
      displayName: "peerAssociations",
      pluralDisplayName: "peerAssociations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHarmonizationRecordMapsPeerRule = defineLink({
  apiName: "harmonizationRecordMapsPeerRule",
  one: {
    object: objRuleHarmonizationRecord,
    metadata: {
      apiName: "harmonizationRecords",
      displayName: "harmonizationRecords",
      pluralDisplayName: "harmonizationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsonamiPeerAssociation,
    metadata: {
      apiName: "mappedPeerAssociation",
      displayName: "mappedPeerAssociation",
      pluralDisplayName: "mappedPeerAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishSbaRule = defineCreateObjectAction({
  objectType: objSbaRegulatoryRule,
  apiName: "publish-sba-rule",
  displayName: "Publish SBA Rule",
  description: "Publishes a new self-regulatory rule into the SBA catalog and creates an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberBank = defineCreateObjectAction({
  objectType: objSbaMemberBank,
  apiName: "register-member-bank",
  displayName: "Register Member Bank",
  description: "Registers a new bank as an SBA member and initializes its compliance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bankName: reqStr(),
    iso3166Code: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "record-compliance-fact",
  displayName: "Record Compliance Fact",
  description: "Appends a new compliance fact to the audit ledger, linking it to a specific rule and member bank.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factHash: reqStr(),
    factStatement: reqStr(),
    observedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry to make it immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    entryTimestamp: reqTs(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncPeerAssociationRules = defineCreateObjectAction({
  objectType: objIsonamiPeerAssociation,
  apiName: "sync-peer-association-rules",
  displayName: "Sync Peer Association Rules",
  description: "Initiates a synchronization of rule catalogs between the SBA and a peer association, creating harmonization records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    associationName: reqStr(),
    iso3166Code: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
