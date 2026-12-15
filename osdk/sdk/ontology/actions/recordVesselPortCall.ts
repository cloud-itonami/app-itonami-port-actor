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
    arrivalTime: {
      displayName: 'ArrivalTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cargoTonnage: {
      displayName: 'CargoTonnage';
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
    departureTime: {
      displayName: 'DepartureTime';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    portCallId: {
      displayName: 'PortCallId';
      multiplicity: false;
      nullable: false;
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
   * Ingests a new vessel port-call event from the vessel actor, linking the call to a world port.
   */
  export interface Params {
    readonly arrivalTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly cargoTonnage?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly portCallId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselImo: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new vessel port-call event from the vessel actor, linking the call to a world port.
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
 * Ingests a new vessel port-call event from the vessel actor, linking the call to a world port.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTime
 * @param {ActionParam.PrimitiveType<"double">} [cargoTonnage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTime
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} portCallId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselImo
 */
export interface recordVesselPortCall extends ActionDefinition<recordVesselPortCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVesselPortCall';
    description: 'Ingests a new vessel port-call event from the vessel actor, linking the call to a world port.';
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
