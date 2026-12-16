import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateBerth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    berthCode: {
      displayName: 'BerthCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    berthLengthMeters: {
      displayName: 'BerthLengthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    deactivationTimestamp: {
      displayName: 'DeactivationTimestamp';
      multiplicity: false;
      nullable: true;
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
    isDeactivated: {
      displayName: 'IsDeactivated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDraughtMeters: {
      displayName: 'MaxDraughtMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a berth as deactivated, preventing new vessel assignments.
   */
  export interface Params {
    readonly berthCode: ActionParam.PrimitiveType<'string'>;

    readonly berthLengthMeters: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deactivationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeactivated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDraughtMeters: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a berth as deactivated, preventing new vessel assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateBerth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateBerth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a berth as deactivated, preventing new vessel assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} berthCode
 * @param {ActionParam.PrimitiveType<"double">} berthLengthMeters
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deactivationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeactivated]
 * @param {ActionParam.PrimitiveType<"double">} maxDraughtMeters
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateBerth extends ActionDefinition<deactivateBerth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateBerth';
    description: 'Marks a berth as deactivated, preventing new vessel assignments.';
    displayName: 'Deactivate Berth';
    modifiedEntities: {
      Berth: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateBerth.ParamsDefinition;
    rid: 'ri.action.deactivate-berth';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-berth';

    signatures: deactivateBerth.Signatures;
  };
  apiName: 'deactivateBerth';
  type: 'action';
  unsanitizedApiName: 'deactivate-berth';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateBerth: deactivateBerth = {
  apiName: 'deactivateBerth',
  type: 'action',
  unsanitizedApiName: 'deactivate-berth',
  osdkMetadata: $osdkMetadata,
};
