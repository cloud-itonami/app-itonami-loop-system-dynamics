export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-system-dynamics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-system-dynamics-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.loopsystemdynamics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopSystemDynamics" as const;
export const ONTOLOGY_DISPLAY_NAME = "Loop System Dynamics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Provider-neutral system-dynamics observation loop that observes real entity facts, evaluates them via kotoba-lang dynamics scoring, decides ranked interventions, acts by writing reports, and records e" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/loop-system-dynamics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LoopRun": "entityId",
  "ObservedEntity": "entityId",
  "DynamicsEvaluation": "entityId",
  "RankedIntervention": "entityId",
  "EvidenceLedgerEntry": "entityId",
  "FleetSyncTopology": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-loop-run": {
    "objectType": "LoopRun",
    "primaryKey": "entityId"
  },
  "complete-loop-run": {
    "objectType": "LoopRun",
    "primaryKey": "entityId"
  },
  "ingest-entity-facts": {
    "objectType": "ObservedEntity",
    "primaryKey": "entityId"
  },
  "rank-intervention": {
    "objectType": "RankedIntervention",
    "primaryKey": "entityId"
  },
  "append-evidence-entry": {
    "objectType": "EvidenceLedgerEntry",
    "primaryKey": "entityId"
  },
  "capture-fleet-topology": {
    "objectType": "FleetSyncTopology",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
