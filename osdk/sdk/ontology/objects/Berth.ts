import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorldPort } from './WorldPort.js';
import type { Terminal } from './Terminal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Berth {
  export type PropertyKeys =
    | 'berthId'
    | 'berthLabel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAvailable'
    | 'maxDraughtMeters'
    | 'maxVesselLengthMeters'
    | 'portId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedBerths: Terminal.ObjectSet;
    readonly port: $SingleLinkAccessor<WorldPort>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BerthId'
     */
    readonly berthId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BerthLabel'
     */
    readonly berthLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAvailable'
     */
    readonly isAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxDraughtMeters'
     */
    readonly maxDraughtMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxVesselLengthMeters'
     */
    readonly maxVesselLengthMeters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PortId'
     */
    readonly portId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Berth, Berth.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Berth.Props = keyof Berth.Props,
  > = $Osdk.Instance<Berth, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Berth.Props = keyof Berth.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Berth extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Berth';
  primaryKeyApiName: 'berthId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Berth.ObjectSet;
    props: Berth.Props;
    linksType: Berth.Links;
    strictProps: Berth.StrictProps;
    requiredProps: 'berthId';
    apiName: 'Berth';
    description: 'A physical berth within a world port where vessels can moor.';
    displayName: 'Berth';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedBerths: $ObjectMetadata.Link<Terminal, true>;
      port: $ObjectMetadata.Link<WorldPort, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'berthId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BerthId'
       */
      berthId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BerthLabel'
       */
      berthLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAvailable'
       */
      isAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxDraughtMeters'
       */
      maxDraughtMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxVesselLengthMeters'
       */
      maxVesselLengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PortId'
       */
      portId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Berth';
    status: 'ACTIVE';
    titleProperty: 'berthId';
    type: 'object';
    visibility: undefined;
  };
}

export const Berth = {
  type: 'object',
  apiName: 'Berth',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'berthId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Berth',
  },
} satisfies Berth & { internalDoNotUseMetadata: { rid: string } } as Berth;
