import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWorldPort {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    portCallId: {
      displayName: 'PortCallId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    portId: {
      displayName: 'PortId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    portName: {
      displayName: 'PortName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    region: {
      displayName: 'Region';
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
  };

  /**
   * Registers a new world port into the registry with its UN/LOCODE, region facet, and initial operational status.
   */
  export interface Params {
    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly portCallId?: ActionParam.PrimitiveType<'string'> | null;

    readonly portId: ActionParam.PrimitiveType<'string'>;

    readonly portName: ActionParam.PrimitiveType<'string'>;

    readonly region: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new world port into the registry with its UN/LOCODE, region facet, and initial operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWorldPort.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWorldPort.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new world port into the registry with its UN/LOCODE, region facet, and initial operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [portCallId]
 * @param {ActionParam.PrimitiveType<"string">} portId
 * @param {ActionParam.PrimitiveType<"string">} portName
 * @param {ActionParam.PrimitiveType<"string">} region
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWorldPort extends ActionDefinition<registerWorldPort.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWorldPort';
    description: 'Registers a new world port into the registry with its UN/LOCODE, region facet, and initial operational status.';
    displayName: 'Register World Port';
    modifiedEntities: {
      WorldPort: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWorldPort.ParamsDefinition;
    rid: 'ri.action.register-world-port';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-world-port';

    signatures: registerWorldPort.Signatures;
  };
  apiName: 'registerWorldPort';
  type: 'action';
  unsanitizedApiName: 'register-world-port';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWorldPort: registerWorldPort = {
  apiName: 'registerWorldPort',
  type: 'action',
  unsanitizedApiName: 'register-world-port',
  osdkMetadata: $osdkMetadata,
};
