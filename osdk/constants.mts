export const REPO_FULL_NAME = "network-awai/app-nist" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-nist-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.nistcsfaiueosgovernance" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppNist" as const;
export const ONTOLOGY_DISPLAY_NAME = "NIST CSF AIUEOS Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology governing NIST Cybersecurity Framework control objectives, AIUEOS artifact provenance, Kotoba type definitions, and migration lifecycle for the network-awai/app-nist reposi" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "nistCsfAiueosGovernanceToRepositoryAnchor",
    "fromObject": "AiueosArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "nistCsfAiueosGovernanceToCanonicalParent",
    "fromObject": "AiueosArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/nist-csf-aiueos-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AiueosArtifact": "entityId",
  "ControlObjective": "entityId",
  "KotobaTypeDefinition": "entityId",
  "MigrationStep": "entityId",
  "ProvenanceRecord": "entityId",
  "SeedDataset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-aiueos-artifact": {
    "objectType": "AiueosArtifact",
    "primaryKey": "entityId"
  },
  "register-provenance-record": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "assess-control-objective": {
    "objectType": "ControlObjective",
    "primaryKey": "entityId"
  },
  "execute-migration-step": {
    "objectType": "MigrationStep",
    "primaryKey": "entityId"
  },
  "activate-seed-dataset": {
    "objectType": "SeedDataset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
