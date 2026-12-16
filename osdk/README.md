<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-port-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-port-actor-v1`
- **Display Name**: World Port Infrastructure Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `portActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `portActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WorldPort` (PK: `entityId`) — A major world port registered in the port actor, identified by UN/LOCODE and geographic coordinates.
- `Terminal` (PK: `entityId`) — A terminal within a world port, handling specific cargo types and operating under terminal authority.
- `Berth` (PK: `entityId`) — A physical berth within a terminal where vessels moor for cargo operations.
- `VesselPortCall` (PK: `entityId`) — A record of a vessel calling at a world port, fed by port-call events from the vessel actor.
- `CellPlan` (PK: `entityId`) — A declarative plan defining which cells exist, which attestations each cell demands, and what effects a fully attested cell may emit.
- `Attestation` (PK: `entityId`) — An attestation record that satisfies a specific gate requirement within a cell plan.
