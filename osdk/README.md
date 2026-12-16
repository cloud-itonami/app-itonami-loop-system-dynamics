<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-system-dynamics — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-system-dynamics-v1`
- **Display Name**: Loop System Dynamics
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `loopSystemDynamicsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `loopSystemDynamicsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ObservedEntity` (PK: `entityId`) — A real-world entity with stock/flow facts ingested for system-dynamics modeling.
- `DynamicsEvaluation` (PK: `evaluationId`) — A scoring result produced by kotoba-lang/dynamics for a given entity or loop archetype.
- `RankedIntervention` (PK: `interventionId`) — A ranked intervention candidate derived from dynamics evaluation, ready for decision.
- `EvidenceLedgerEntry` (PK: `ledgerEntryId`) — An append-only ledger record capturing evidence from a loop run.
- `LoopRun` (PK: `loopRunId`) — A single execution of the observe-evaluate-decide-act-record loop.
- `FleetSyncTopology` (PK: `topologyId`) — Topology snapshot of fleet synchronization state across entities.
