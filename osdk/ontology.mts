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
  description: "Common governed interface for network-awai/app-nist under ADR-2608130100 and ADR-0093.",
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

export const objControlObjective = defineObject({
  apiName: "ControlObjective",
  displayName: "CSF Control Objective",
  pluralDisplayName: "CSF Control Objectives",
  description: "A single NIST CSF control objective (e.g. ID.AM-1) tracked for compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    csfId: str(),
    functionName: str(),
    implementationStatus: str(),
    lastAssessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosArtifact = defineObject({
  apiName: "AiueosArtifact",
  displayName: "AIUEOS Artifact",
  pluralDisplayName: "AIUEOS Artifacts",
  description: "A governance artifact produced by the AIUEOS pipeline, such as a CSF definition or WASM publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactFormat: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaTypeDefinition = defineObject({
  apiName: "KotobaTypeDefinition",
  displayName: "Kotoba S-Form Type",
  pluralDisplayName: "Kotoba S-Form Types",
  description: "A Kotoba S-form type definition used for structured data validation in the application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    typeName: str(),
    sourceFile: str(),
    fieldCount: int(),
    hasParityTest: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "A provenance entry tracking the origin and transformation history of an artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceCommit: str(),
    transformStep: str(),
    capturedAt: ts(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationStep = defineObject({
  apiName: "MigrationStep",
  displayName: "Migration Step",
  pluralDisplayName: "Migration Steps",
  description: "A single step in the data or schema migration pipeline defined in migration.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepOrder: int(),
    stepDescription: str(),
    isReversible: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedDataset = defineObject({
  apiName: "SeedDataset",
  displayName: "Seed Dataset",
  pluralDisplayName: "Seed Datasets",
  description: "A seed dataset used to populate the Kotoba ontology or test environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetName: str(),
    recordCount: int(),
    generatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactCoversControl = defineLink({
  apiName: "artifactCoversControl",
  one: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "coveredControls",
      displayName: "coveredControls",
      pluralDisplayName: "coveredControls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControlObjective,
    metadata: {
      apiName: "coveringArtifacts",
      displayName: "coveringArtifacts",
      pluralDisplayName: "coveringArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactHasProvenance = defineLink({
  apiName: "artifactHasProvenance",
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
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTypeDefinitionValidatesArtifact = defineLink({
  apiName: "typeDefinitionValidatesArtifact",
  one: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "validatedArtifacts",
      displayName: "validatedArtifacts",
      pluralDisplayName: "validatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosArtifact,
    metadata: {
      apiName: "validatingType",
      displayName: "validatingType",
      pluralDisplayName: "validatingType",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationStepReferencesType = defineLink({
  apiName: "migrationStepReferencesType",
  one: {
    object: objMigrationStep,
    metadata: {
      apiName: "referencedTypes",
      displayName: "referencedTypes",
      pluralDisplayName: "referencedTypes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "referencingStep",
      displayName: "referencingStep",
      pluralDisplayName: "referencingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedDatasetPopulatesType = defineLink({
  apiName: "seedDatasetPopulatesType",
  one: {
    object: objSeedDataset,
    metadata: {
      apiName: "populatedTypes",
      displayName: "populatedTypes",
      pluralDisplayName: "populatedTypes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaTypeDefinition,
    metadata: {
      apiName: "populatingDataset",
      displayName: "populatingDataset",
      pluralDisplayName: "populatingDataset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssessControlObjective = defineCreateObjectAction({
  objectType: objControlObjective,
  apiName: "assess-control-objective",
  displayName: "Assess Control Objective",
  description: "Update the implementation status and last assessment timestamp for a CSF control objective.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    csfId: reqStr(),
    functionName: reqStr(),
    implementationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAiueosArtifact = defineCreateObjectAction({
  objectType: objAiueosArtifact,
  apiName: "publish-aiueos-artifact",
  displayName: "Publish AIUEOS Artifact",
  description: "Mark an AIUEOS artifact as published and record the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactFormat: reqStr(),
    isPublished: reqBool(),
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
  description: "Create a new provenance record linking an artifact to its transformation history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceCommit: reqStr(),
    transformStep: reqStr(),
    capturedAt: reqTs(),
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
  description: "Record the execution timestamp for a migration step and update its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepOrder: reqInt(),
    stepDescription: reqStr(),
    isReversible: reqBool(),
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
  description: "Toggle the active state of a seed dataset for use in ontology population.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetName: reqStr(),
    recordCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
