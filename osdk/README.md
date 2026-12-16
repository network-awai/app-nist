<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-nist — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-nist-v1`
- **Display Name**: NIST CSF AIUEOS Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `nistCsfAiueosGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `nistCsfAiueosGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AiueosArtifact` (PK: `entityId`) — A compiled or published AIUEOS artifact (WASM, EDN, or CLJK) tracked through its full lifecycle from publication to provenance binding.
- `ControlObjective` (PK: `entityId`) — A NIST CSF control objective (e.g., ID.AM-1, PR.DS-2) with assessment status, risk rating, and linkage to governing artifacts.
- `KotobaTypeDefinition` (PK: `entityId`) — A Kotoba S-form type definition used to enforce domain invariants and shape validation across the ontology.
- `MigrationStep` (PK: `entityId`) — A single step in the ontology migration pipeline, tracking execution state, ordering, and rollback eligibility.
- `ProvenanceRecord` (PK: `entityId`) — An immutable provenance record binding an AIUEOS artifact to its source, build environment, and publication authority.
- `SeedDataset` (PK: `entityId`) — A seed dataset used to bootstrap the ontology with initial control objectives, type definitions, and migration steps.
