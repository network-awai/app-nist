export const REPO_FULL_NAME = "network-awai/app-nist" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-nist-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.nistcsfaiueos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppNist" as const;
export const ONTOLOGY_DISPLAY_NAME = "NIST CSF AIUEOS Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking NIST Cybersecurity Framework controls, AIUEOS governance artifacts, and Kotoba S-form type definitions across the network-awai product surface." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nist-csf-aiueos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ControlObjective": "entityId",
  "AiueosArtifact": "entityId",
  "KotobaTypeDefinition": "entityId",
  "ProvenanceRecord": "entityId",
  "MigrationStep": "entityId",
  "SeedDataset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assess-control-objective": {
    "objectType": "ControlObjective",
    "primaryKey": "entityId"
  },
  "publish-aiueos-artifact": {
    "objectType": "AiueosArtifact",
    "primaryKey": "entityId"
  },
  "register-provenance-record": {
    "objectType": "ProvenanceRecord",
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
