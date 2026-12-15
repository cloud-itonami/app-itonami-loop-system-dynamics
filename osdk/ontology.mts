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
  description: "Common governed interface for cloud-itonami/app-itonami-loop-system-dynamics under ADR-2608130100 and ADR-0093.",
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

export const objLoopRun = defineObject({
  apiName: "LoopRun",
  displayName: "Loop Run",
  pluralDisplayName: "Loop Runs",
  description: "A single execution of the observe-evaluate-decide-act-record pipeline, scoped to a set of entities and a specific analysis domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    domainTag: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    entityCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservedEntity = defineObject({
  apiName: "ObservedEntity",
  displayName: "Observed Entity",
  pluralDisplayName: "Observed Entitys",
  description: "A real-world entity with stock and flow facts that has been ingested into the system-dynamics model for observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    entityType: str(),
    sourceUrl: str(),
    ingestedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDynamicsEvaluation = defineObject({
  apiName: "DynamicsEvaluation",
  displayName: "Dynamics Evaluation",
  pluralDisplayName: "Dynamics Evaluations",
  description: "The scoring result produced by kotoba-lang/dynamics for a set of entities, including leverage-point math and loop-archetype structural strength.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evaluationId: str(),
    leverageScore: dbl(),
    structuralStrength: dbl(),
    archetypeLabel: str(),
    evaluatedAt: ts(),
    confidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRankedIntervention = defineObject({
  apiName: "RankedIntervention",
  displayName: "Ranked Intervention",
  pluralDisplayName: "Ranked Interventions",
  description: "A proposed intervention ranked by expected system-dynamics impact, produced during the decide phase of the loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    interventionId: str(),
    rank: int(),
    interventionDescription: str(),
    expectedImpact: dbl(),
    targetEntityType: str(),
    proposedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceLedgerEntry = defineObject({
  apiName: "EvidenceLedgerEntry",
  displayName: "Evidence Ledger Entry",
  pluralDisplayName: "Evidence Ledger Entrys",
  description: "An append-only record in the evidence ledger capturing the outcome of a loop run, including reports written and decisions made.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    ledgerFile: str(),
    reportPath: str(),
    appendedAt: ts(),
    isImmutable: bool(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetSyncTopology = defineObject({
  apiName: "FleetSyncTopology",
  displayName: "Fleet Sync Topology",
  pluralDisplayName: "Fleet Sync Topologys",
  description: "A topology graph describing synchronization relationships among fleet entities, used for fleet-sync domain analysis within the loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topologyId: str(),
    nodeCount: int(),
    edgeCount: int(),
    syncLagSeconds: int(),
    topologizedAt: ts(),
    isConsistent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservedEntitiesInRun = defineLink({
  apiName: "observedEntitiesInRun",
  one: {
    object: objLoopRun,
    metadata: {
      apiName: "observedEntities",
      displayName: "observedEntities",
      pluralDisplayName: "observedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "containingRun",
      displayName: "containingRun",
      pluralDisplayName: "containingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatedEntities = defineLink({
  apiName: "evaluatedEntities",
  one: {
    object: objDynamicsEvaluation,
    metadata: {
      apiName: "evaluatedEntities",
      displayName: "evaluatedEntities",
      pluralDisplayName: "evaluatedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "evaluation",
      displayName: "evaluation",
      pluralDisplayName: "evaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposedInterventions = defineLink({
  apiName: "proposedInterventions",
  one: {
    object: objRankedIntervention,
    metadata: {
      apiName: "proposedInterventions",
      displayName: "proposedInterventions",
      pluralDisplayName: "proposedInterventions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDynamicsEvaluation,
    metadata: {
      apiName: "sourceEvaluation",
      displayName: "sourceEvaluation",
      pluralDisplayName: "sourceEvaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedEvidence = defineLink({
  apiName: "recordedEvidence",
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
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTopologyNodes = defineLink({
  apiName: "topologyNodes",
  one: {
    object: objFleetSyncTopology,
    metadata: {
      apiName: "topologyNodes",
      displayName: "topologyNodes",
      pluralDisplayName: "topologyNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservedEntity,
    metadata: {
      apiName: "topology",
      displayName: "topology",
      pluralDisplayName: "topology",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartLoopRun = defineCreateObjectAction({
  objectType: objLoopRun,
  apiName: "start-loop-run",
  displayName: "Start Loop Run",
  description: "Initiates a new system-dynamics loop run for a specified domain tag and set of observed entities, transitioning status to running.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    domainTag: reqStr(),
    startedAt: reqTs(),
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
  description: "Marks a running loop run as completed, sets the completedAt timestamp, and triggers evidence ledger recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    domainTag: reqStr(),
    startedAt: reqTs(),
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
  description: "Creates or updates an observed entity record with real-world stock and flow facts from an external data source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    entityType: reqStr(),
    sourceUrl: reqStr(),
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
  description: "Assigns a rank and expected impact score to a proposed intervention based on dynamics evaluation results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    interventionId: reqStr(),
    rank: reqInt(),
    interventionDescription: reqStr(),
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
  description: "Appends a new immutable entry to the evidence ledger, recording the report path and cryptographic hash of the evidence payload.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    ledgerFile: reqStr(),
    reportPath: reqStr(),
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
  description: "Captures a point-in-time snapshot of fleet synchronization topology including node counts, edge counts, and sync lag metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topologyId: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
