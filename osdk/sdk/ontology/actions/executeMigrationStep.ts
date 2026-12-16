import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMigrationStep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isExecuted: {
      displayName: 'IsExecuted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rollbackEligible: {
      displayName: 'RollbackEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stepId: {
      displayName: 'StepId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepOrder: {
      displayName: 'StepOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a single migration step in the ontology migration pipeline. Validates executionMode, enforces stepOrder sequencing, and records executedAt upon completion.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecuted: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rollbackEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stepId: ActionParam.PrimitiveType<'string'>;

    readonly stepOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a single migration step in the ontology migration pipeline. Validates executionMode, enforces stepOrder sequencing, and records executedAt upon completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMigrationStep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMigrationStep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a single migration step in the ontology migration pipeline. Validates executionMode, enforces stepOrder sequencing, and records executedAt upon completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExecuted
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [rollbackEligible]
 * @param {ActionParam.PrimitiveType<"string">} stepId
 * @param {ActionParam.PrimitiveType<"integer">} stepOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMigrationStep extends ActionDefinition<executeMigrationStep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMigrationStep';
    description: 'Executes a single migration step in the ontology migration pipeline. Validates executionMode, enforces stepOrder sequencing, and records executedAt upon completion.';
    displayName: 'Execute Migration Step';
    modifiedEntities: {
      MigrationStep: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMigrationStep.ParamsDefinition;
    rid: 'ri.action.execute-migration-step';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-migration-step';

    signatures: executeMigrationStep.Signatures;
  };
  apiName: 'executeMigrationStep';
  type: 'action';
  unsanitizedApiName: 'execute-migration-step';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMigrationStep: executeMigrationStep = {
  apiName: 'executeMigrationStep',
  type: 'action',
  unsanitizedApiName: 'execute-migration-step',
  osdkMetadata: $osdkMetadata,
};
