import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CellPlan } from './CellPlan.js';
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

export namespace Attestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'cellPlanId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateDescription'
    | 'gateIndex'
    | 'governanceStatus'
    | 'isSatisfied'
    | 'satisfiedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cellPlan: $SingleLinkAccessor<CellPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CellPlanId'
     */
    readonly cellPlanId: $PropType['string'] | undefined;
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
     *   display name: 'GateDescription'
     */
    readonly gateDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateIndex'
     */
    readonly gateIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSatisfied'
     */
    readonly isSatisfied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SatisfiedAt'
     */
    readonly satisfiedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Attestation, Attestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Attestation.Props = keyof Attestation.Props,
  > = $Osdk.Instance<Attestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Attestation.Props = keyof Attestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Attestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Attestation';
  primaryKeyApiName: 'attestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Attestation.ObjectSet;
    props: Attestation.Props;
    linksType: Attestation.Links;
    strictProps: Attestation.StrictProps;
    requiredProps: 'attestationId';
    apiName: 'Attestation';
    description: 'A single attestation gate that must be satisfied for a cell plan to transition from blocked to ready.';
    displayName: 'Attestation';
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
      cellPlan: $ObjectMetadata.Link<CellPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellPlanId'
       */
      cellPlanId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateDescription'
       */
      gateDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateIndex'
       */
      gateIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSatisfied'
       */
      isSatisfied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SatisfiedAt'
       */
      satisfiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.Attestation';
    status: 'ACTIVE';
    titleProperty: 'attestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const Attestation = {
  type: 'object',
  apiName: 'Attestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Attestation',
  },
} satisfies Attestation & { internalDoNotUseMetadata: { rid: string } } as Attestation;
