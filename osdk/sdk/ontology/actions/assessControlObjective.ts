import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessControlObjective {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentStatus: {
      displayName: 'AssessmentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    objectiveId: {
      displayName: 'ObjectiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectiveName: {
      displayName: 'ObjectiveName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    riskRating: {
      displayName: 'RiskRating';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Executes an assessment against a NIST CSF control objective, updating riskRating, assessmentStatus, and lastAssessedAt. Transitions status from not-assessed to in-progress or compl
   */
  export interface Params {
    readonly assessmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly objectiveId: ActionParam.PrimitiveType<'string'>;

    readonly objectiveName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskRating: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes an assessment against a NIST CSF control objective, updating riskRating, assessmentStatus, and lastAssessedAt. Transitions status from not-assessed to in-progress or compl
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessControlObjective.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessControlObjective.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes an assessment against a NIST CSF control objective, updating riskRating, assessmentStatus, and lastAssessedAt. Transitions status from not-assessed to in-progress or compl
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentStatus]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"string">} objectiveId
 * @param {ActionParam.PrimitiveType<"string">} objectiveName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} riskRating
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessControlObjective extends ActionDefinition<assessControlObjective.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessControlObjective';
    description: 'Executes an assessment against a NIST CSF control objective, updating riskRating, assessmentStatus, and lastAssessedAt. Transitions status from not-assessed to in-progress or compl';
    displayName: 'Assess Control Objective';
    modifiedEntities: {
      ControlObjective: {
        created: true;
        modified: false;
      };
    };
    parameters: assessControlObjective.ParamsDefinition;
    rid: 'ri.action.assess-control-objective';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-control-objective';

    signatures: assessControlObjective.Signatures;
  };
  apiName: 'assessControlObjective';
  type: 'action';
  unsanitizedApiName: 'assess-control-objective';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessControlObjective: assessControlObjective = {
  apiName: 'assessControlObjective',
  type: 'action',
  unsanitizedApiName: 'assess-control-objective',
  osdkMetadata: $osdkMetadata,
};
