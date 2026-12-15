import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace satisfyAttestationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellPlanId: {
      displayName: 'CellPlanId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateDescription: {
      displayName: 'GateDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateIndex: {
      displayName: 'GateIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    satisfiedAt: {
      displayName: 'SatisfiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a single attestation gate as satisfied, recording the satisfaction timestamp.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly cellPlanId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateDescription: ActionParam.PrimitiveType<'string'>;

    readonly gateIndex: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly satisfiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a single attestation gate as satisfied, recording the satisfaction timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: satisfyAttestationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<satisfyAttestationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a single attestation gate as satisfied, recording the satisfaction timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [cellPlanId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateDescription
 * @param {ActionParam.PrimitiveType<"integer">} gateIndex
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSatisfied
 * @param {ActionParam.PrimitiveType<"timestamp">} [satisfiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface satisfyAttestationGate extends ActionDefinition<satisfyAttestationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'satisfyAttestationGate';
    description: 'Marks a single attestation gate as satisfied, recording the satisfaction timestamp.';
    displayName: 'Satisfy Attestation Gate';
    modifiedEntities: {
      Attestation: {
        created: true;
        modified: false;
      };
    };
    parameters: satisfyAttestationGate.ParamsDefinition;
    rid: 'ri.action.satisfy-attestation-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'satisfy-attestation-gate';

    signatures: satisfyAttestationGate.Signatures;
  };
  apiName: 'satisfyAttestationGate';
  type: 'action';
  unsanitizedApiName: 'satisfy-attestation-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const satisfyAttestationGate: satisfyAttestationGate = {
  apiName: 'satisfyAttestationGate',
  type: 'action',
  unsanitizedApiName: 'satisfy-attestation-gate',
  osdkMetadata: $osdkMetadata,
};
