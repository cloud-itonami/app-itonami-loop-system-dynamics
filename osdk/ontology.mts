import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservedEntity = defineObject({
  apiName: "ObservedEntity",
  displayName: "Observed Entity",
  pluralDisplayName: "Observed Entitys",
  description: "A real-world entity with stock/flow facts ingested for system-dynamics modeling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    entityCategory: str(),
    stockLevel: dbl(),
    flowRate: dbl(),
    lastObservedAt: ts(),
    loopRunId: str(),
    topologyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDynamicsEvaluation = defineObject({
  apiName: "DynamicsEvaluation",
  displayName: "Dynamics Evaluation",
  pluralDisplayName: "Dynamics Evaluations",
  description: "A scoring result produced by kotoba-lang/dynamics for a given entity or loop archetype.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    leverageScore: dbl(),
    loopArchetype: str(),
    structuralStrength: dbl(),
    evaluatedAt: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRankedIntervention = defineObject({
  apiName: "RankedIntervention",
  displayName: "Ranked Intervention",
  pluralDisplayName: "Ranked Interventions",
  description: "A ranked intervention candidate derived from dynamics evaluation, ready for decision.",
  primaryKeyPropertyApiName: "interventionId",
  titlePropertyApiName: "interventionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    interventionId: str(),
    interventionDescription: str(),
    rank: int(),
    expectedImpact: dbl(),
    isApproved: bool(),
    evaluationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceLedgerEntry = defineObject({
  apiName: "EvidenceLedgerEntry",
  displayName: "Evidence Ledger Entry",
  pluralDisplayName: "Evidence Ledger Entrys",
  description: "An append-only ledger record capturing evidence from a loop run.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    evidenceType: str(),
    evidencePayload: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    loopRunId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoopRun = defineObject({
  apiName: "LoopRun",
  displayName: "Loop Run",
  pluralDisplayName: "Loop Runs",
  description: "A single execution of the observe-evaluate-decide-act-record loop.",
  primaryKeyPropertyApiName: "loopRunId",
  titlePropertyApiName: "loopRunId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loopRunId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    entityCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetSyncTopology = defineObject({
  apiName: "FleetSyncTopology",
  displayName: "Fleet Sync Topology",
  pluralDisplayName: "Fleet Sync Topologys",
  description: "Topology snapshot of fleet synchronization state across entities.",
  primaryKeyPropertyApiName: "topologyId",
  titlePropertyApiName: "topologyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    topologyId: str(),
    nodeCount: int(),
    syncLagSeconds: int(),
    isConsistent: bool(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservedEntityHasEvaluation = defineLink({
  apiName: "observedEntityHasEvaluation",
  one: {
    object: objObservedEntity,
    metadata: {
      apiName: "evaluations",
      displayName: "evaluations",
      pluralDisplayName: "evaluations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsEvaluation,
    metadata: {
      apiName: "observedEntity",
      displayName: "observedEntity",
      pluralDisplayName: "observedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluationYieldsIntervention = defineLink({
  apiName: "evaluationYieldsIntervention",
  one: {
    object: objDynamicsEvaluation,
    metadata: {
      apiName: "interventions",
      displayName: "interventions",
      pluralDisplayName: "interventions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRankedIntervention,
    metadata: {
      apiName: "evaluation",
      displayName: "evaluation",
      pluralDisplayName: "evaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evaluationId",
});

export const linkLoopRunProducesEvidence = defineLink({
  apiName: "loopRunProducesEvidence",
  one: {
    object: objLoopRun,
    metadata: {
      apiName: "evidenceEntries",
      displayName: "evidenceEntries",
      pluralDisplayName: "evidenceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceLedgerEntry,
    metadata: {
      apiName: "loopRun",
      displayName: "loopRun",
      pluralDisplayName: "loopRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loopRunId",
});

export const linkLoopRunCoversEntity = defineLink({
  apiName: "loopRunCoversEntity",
  one: {
    object: objLoopRun,
    metadata: {
      apiName: "coveredEntities",
      displayName: "coveredEntities",
      pluralDisplayName: "coveredEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "loopRun",
      displayName: "loopRun",
      pluralDisplayName: "loopRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loopRunId",
});

export const linkFleetTopologyContainsEntity = defineLink({
  apiName: "fleetTopologyContainsEntity",
  one: {
    object: objFleetSyncTopology,
    metadata: {
      apiName: "topologyEntities",
      displayName: "topologyEntities",
      pluralDisplayName: "topologyEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "fleetTopology",
      displayName: "fleetTopology",
      pluralDisplayName: "fleetTopology",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "topologyId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "loopSystemDynamicsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "loopSystemDynamicsGovernedRecords",
      displayName: "loopSystemDynamicsGovernedRecords",
      pluralDisplayName: "loopSystemDynamicsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "loopSystemDynamicsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "loopSystemDynamicsDomainItems",
      displayName: "loopSystemDynamicsDomainItems",
      pluralDisplayName: "loopSystemDynamicsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartLoopRun = defineCreateObjectAction({
  objectType: objLoopRun,
  apiName: "start-loop-run",
  displayName: "Start Loop Run",
  description: "Initiates a new system-dynamics loop run with a specified set of entities.",
  status: "active",
  parameterConfiguration: {
    loopRunId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestEntityFacts = defineCreateObjectAction({
  objectType: objObservedEntity,
  apiName: "ingest-entity-facts",
  displayName: "Ingest Entity Facts",
  description: "Ingests real stock/flow facts for an observed entity from external sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    entityCategory: reqStr(),
    stockLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRankIntervention = defineCreateObjectAction({
  objectType: objRankedIntervention,
  apiName: "rank-intervention",
  displayName: "Rank Intervention",
  description: "Ranks a candidate intervention based on dynamics evaluation scores.",
  status: "active",
  parameterConfiguration: {
    interventionId: reqStr(),
    interventionDescription: reqStr(),
    rank: reqInt(),
    expectedImpact: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendEvidenceEntry = defineCreateObjectAction({
  objectType: objEvidenceLedgerEntry,
  apiName: "append-evidence-entry",
  displayName: "Append Evidence Entry",
  description: "Appends an immutable evidence record to the ledger for auditability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    evidenceType: reqStr(),
    evidencePayload: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteLoopRun = defineCreateObjectAction({
  objectType: objLoopRun,
  apiName: "complete-loop-run",
  displayName: "Complete Loop Run",
  description: "Marks a loop run as completed and records final status.",
  status: "active",
  parameterConfiguration: {
    loopRunId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureFleetTopology = defineCreateObjectAction({
  objectType: objFleetSyncTopology,
  apiName: "capture-fleet-topology",
  displayName: "Capture Fleet Topology",
  description: "Captures a point-in-time snapshot of fleet synchronization topology.",
  status: "active",
  parameterConfiguration: {
    topologyId: reqStr(),
    nodeCount: reqInt(),
    syncLagSeconds: reqInt(),
    isConsistent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
