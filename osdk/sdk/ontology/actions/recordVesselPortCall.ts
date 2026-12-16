import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordVesselPortCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTimestamp: {
      displayName: 'ArrivalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    callStatus: {
      displayName: 'CallStatus';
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
    cargoTonnes: {
      displayName: 'CargoTonnes';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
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
    vesselImo: {
      displayName: 'VesselImo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a vessel port call event fed from the vessel actor, linking the call to a world port and berth.
   */
  export interface Params {
    readonly arrivalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly callStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cargoTonnes?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselImo: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a vessel port call event fed from the vessel actor, linking the call to a world port and berth.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordVesselPortCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordVesselPortCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a vessel port call event fed from the vessel actor, linking the call to a world port and berth.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [callStatus]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [cargoTonnes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselImo
 */
export interface recordVesselPortCall extends ActionDefinition<recordVesselPortCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVesselPortCall';
    description: 'Records a vessel port call event fed from the vessel actor, linking the call to a world port and berth.';
    displayName: 'Record Vessel Port Call';
    modifiedEntities: {
      VesselPortCall: {
        created: true;
        modified: false;
      };
    };
    parameters: recordVesselPortCall.ParamsDefinition;
    rid: 'ri.action.record-vessel-port-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-vessel-port-call';

    signatures: recordVesselPortCall.Signatures;
  };
  apiName: 'recordVesselPortCall';
  type: 'action';
  unsanitizedApiName: 'record-vessel-port-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordVesselPortCall: recordVesselPortCall = {
  apiName: 'recordVesselPortCall',
  type: 'action',
  unsanitizedApiName: 'record-vessel-port-call',
  osdkMetadata: $osdkMetadata,
};
