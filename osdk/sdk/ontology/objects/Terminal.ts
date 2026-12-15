import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorldPort } from './WorldPort.js';
import type { Berth } from './Berth.js';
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

export namespace Terminal {
  export type PropertyKeys =
    | 'annualThroughputTeu'
    | 'berthId'
    | 'cargoType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatingSince'
    | 'portId'
    | 'terminalId'
    | 'terminalName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly port: $SingleLinkAccessor<WorldPort>;
    readonly terminal: $SingleLinkAccessor<Berth>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualThroughputTeu'
     */
    readonly annualThroughputTeu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BerthId'
     */
    readonly berthId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CargoType'
     */
    readonly cargoType: $PropType['string'] | undefined;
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
     *   display name: 'OperatingSince'
     */
    readonly operatingSince: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PortId'
     */
    readonly portId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TerminalId'
     */
    readonly terminalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TerminalName'
     */
    readonly terminalName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Terminal, Terminal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Terminal.Props = keyof Terminal.Props,
  > = $Osdk.Instance<Terminal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Terminal.Props = keyof Terminal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Terminal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Terminal';
  primaryKeyApiName: 'terminalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Terminal.ObjectSet;
    props: Terminal.Props;
    linksType: Terminal.Links;
    strictProps: Terminal.StrictProps;
    requiredProps: 'terminalId';
    apiName: 'Terminal';
    description: 'A cargo-handling terminal within a world port, partitioned by cargo type facet.';
    displayName: 'Terminal';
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
      port: $ObjectMetadata.Link<WorldPort, false>;
      terminal: $ObjectMetadata.Link<Berth, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'terminalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualThroughputTeu'
       */
      annualThroughputTeu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BerthId'
       */
      berthId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CargoType'
       */
      cargoType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OperatingSince'
       */
      operatingSince: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PortId'
       */
      portId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerminalId'
       */
      terminalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerminalName'
       */
      terminalName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Terminal';
    status: 'ACTIVE';
    titleProperty: 'terminalId';
    type: 'object';
    visibility: undefined;
  };
}

export const Terminal = {
  type: 'object',
  apiName: 'Terminal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'terminalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Terminal',
  },
} satisfies Terminal & { internalDoNotUseMetadata: { rid: string } } as Terminal;
