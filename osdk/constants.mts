export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-system-dynamics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-system-dynamics-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopsystemdynamics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopSystemDynamics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loop System Dynamics" as const;
export const ONTOLOGY_SUMMARY = "Provider-neutral system-dynamics observation loop that observes real entity facts, evaluates leverage through kotoba-lang dynamics scoring, ranks interventions, and records append-only evidence." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "loopSystemDynamicsToRepositoryAnchor",
    "fromObject": "ObservedEntity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "loopSystemDynamicsToCanonicalParent",
    "fromObject": "ObservedEntity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-system-dynamics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ObservedEntity": "entityId",
  "DynamicsEvaluation": "evaluationId",
  "RankedIntervention": "interventionId",
  "EvidenceLedgerEntry": "ledgerEntryId",
  "LoopRun": "loopRunId",
  "FleetSyncTopology": "topologyId"
} as const;
export const ACTION_BINDINGS = {
  "start-loop-run": {
    "objectType": "LoopRun",
    "primaryKey": "loopRunId"
  },
  "ingest-entity-facts": {
    "objectType": "ObservedEntity",
    "primaryKey": "entityId"
  },
  "rank-intervention": {
    "objectType": "RankedIntervention",
    "primaryKey": "interventionId"
  },
  "append-evidence-entry": {
    "objectType": "EvidenceLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "complete-loop-run": {
    "objectType": "LoopRun",
    "primaryKey": "loopRunId"
  },
  "capture-fleet-topology": {
    "objectType": "FleetSyncTopology",
    "primaryKey": "topologyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
