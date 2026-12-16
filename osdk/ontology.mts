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

export const objAiueosArtifact = defineObject({
  apiName: "AiueosArtifact",
  displayName: "AIUEOS Artifact",
  pluralDisplayName: "AIUEOS Artifacts",
  description: "A compiled or published AIUEOS artifact (WASM, EDN, or CLJK) tracked through its full lifecycle from publication to provenance binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    artifactFormat: str(),
    publicationTimestamp: ts(),
    isPublished: bool(),
    sourceHash: str(),
    buildVersion: str(),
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

export const objControlObjective = defineObject({
  apiName: "ControlObjective",
  displayName: "Control Objective",
  pluralDisplayName: "Control Objectives",
  description: "A NIST CSF control objective (e.g., ID.AM-1, PR.DS-2) with assessment status, risk rating, and linkage to governing artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    objectiveId: str(),
    objectiveName: str(),
    riskRating: dbl(),
    assessmentStatus: str(),
    lastAssessedAt: ts(),
    isCompliant: bool(),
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

export const objKotobaTypeDefinition = defineObject({
  apiName: "KotobaTypeDefinition",
  displayName: "Kotoba Type Definition",
  pluralDisplayName: "Kotoba Type Definitions",
  description: "A Kotoba S-form type definition used to enforce domain invariants and shape validation across the ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    typeName: str(),
    schemaVersion: str(),
    invariantCount: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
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

export const objMigrationStep = defineObject({
  apiName: "MigrationStep",
  displayName: "Migration Step",
  pluralDisplayName: "Migration Steps",
  description: "A single step in the ontology migration pipeline, tracking execution state, ordering, and rollback eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepId: str(),
    stepOrder: int(),
    isExecuted: bool(),
    executedAt: ts(),
    rollbackEligible: bool(),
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

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "An immutable provenance record binding an AIUEOS artifact to its source, build environment, and publication authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    sourceRepository: str(),
    buildCommitHash: str(),
    registeredAt: ts(),
    integrityDigest: str(),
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

export const objSeedDataset = defineObject({
  apiName: "SeedDataset",
  displayName: "Seed Dataset",
  pluralDisplayName: "Seed Datasets",
  description: "A seed dataset used to bootstrap the ontology with initial control objectives, type definitions, and migration steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetId: str(),
    datasetName: str(),
    recordCount: int(),
    isActivated: bool(),
    activatedAt: ts(),
    sourceFormat: str(),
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

export const linkArtifactProvenance = defineLink({
  apiName: "artifactProvenance",
  one: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObjectiveArtifact = defineLink({
  apiName: "objectiveArtifact",
  one: {
    object: objControlObjective,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "objective",
      displayName: "objective",
      pluralDisplayName: "objective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTypeDefinitionMigration = defineLink({
  apiName: "typeDefinitionMigration",
  one: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "migrationSteps",
      displayName: "migrationSteps",
      pluralDisplayName: "migrationSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationStep,
    metadata: {
      apiName: "typeDefinition",
      displayName: "typeDefinition",
      pluralDisplayName: "typeDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedDatasetMigration = defineLink({
  apiName: "seedDatasetMigration",
  one: {
    object: objSeedDataset,
    metadata: {
      apiName: "migrationSteps",
      displayName: "migrationSteps",
      pluralDisplayName: "migrationSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationStep,
    metadata: {
      apiName: "seedDataset",
      displayName: "seedDataset",
      pluralDisplayName: "seedDataset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvenanceObjective = defineLink({
  apiName: "provenanceObjective",
  one: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "objectives",
      displayName: "objectives",
      pluralDisplayName: "objectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlObjective,
    metadata: {
      apiName: "provenanceRecord",
      displayName: "provenanceRecord",
      pluralDisplayName: "provenanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "nistCsfAiueosGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "nistCsfAiueosGovernanceGovernedRecords",
      displayName: "nistCsfAiueosGovernanceGovernedRecords",
      pluralDisplayName: "nistCsfAiueosGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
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
  apiName: "nistCsfAiueosGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "nistCsfAiueosGovernanceDomainItems",
      displayName: "nistCsfAiueosGovernanceDomainItems",
      pluralDisplayName: "nistCsfAiueosGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishAiueosArtifact = defineCreateObjectAction({
  objectType: objAiueosArtifact,
  apiName: "publish-aiueos-artifact",
  displayName: "Publish AIUEOS Artifact",
  description: "Publishes a compiled AIUEOS artifact, setting isPublished to true and recording the publicationTimestamp. Requires a valid sourceHash and buildVersion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    artifactFormat: reqStr(),
    publicationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProvenanceRecord = defineCreateObjectAction({
  objectType: objProvenanceRecord,
  apiName: "register-provenance-record",
  displayName: "Register Provenance Record",
  description: "Registers an immutable provenance record binding an artifact to its source repository, build commit, and egress posture. Computes the integrityDigest upon registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    sourceRepository: reqStr(),
    buildCommitHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessControlObjective = defineCreateObjectAction({
  objectType: objControlObjective,
  apiName: "assess-control-objective",
  displayName: "Assess Control Objective",
  description: "Executes an assessment against a NIST CSF control objective, updating riskRating, assessmentStatus, and lastAssessedAt. Transitions status from not-assessed to in-progress or compl",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    objectiveId: reqStr(),
    objectiveName: reqStr(),
    riskRating: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigrationStep = defineCreateObjectAction({
  objectType: objMigrationStep,
  apiName: "execute-migration-step",
  displayName: "Execute Migration Step",
  description: "Executes a single migration step in the ontology migration pipeline. Validates executionMode, enforces stepOrder sequencing, and records executedAt upon completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepId: reqStr(),
    stepOrder: reqInt(),
    isExecuted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSeedDataset = defineCreateObjectAction({
  objectType: objSeedDataset,
  apiName: "activate-seed-dataset",
  displayName: "Activate Seed Dataset",
  description: "Activates a seed dataset into the ontology, setting isActivated to true and recording activatedAt. Triggers creation of associated migration steps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetId: reqStr(),
    datasetName: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
