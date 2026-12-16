import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ObservedEntity } from './ObservedEntity.js';
import type { RankedIntervention } from './RankedIntervention.js';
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

export namespace DynamicsEvaluation {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'evaluatedAt'
    | 'evaluationId'
    | 'executionMode'
    | 'governanceStatus'
    | 'leverageScore'
    | 'loopArchetype'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'structuralStrength'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly interventions: RankedIntervention.ObjectSet;
    readonly observedEntity: $SingleLinkAccessor<ObservedEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationId'
     */
    readonly evaluationId: $PropType['string'];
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
     *   display name: 'LeverageScore'
     */
    readonly leverageScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopArchetype'
     */
    readonly loopArchetype: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StructuralStrength'
     */
    readonly structuralStrength: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DynamicsEvaluation, DynamicsEvaluation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DynamicsEvaluation.Props = keyof DynamicsEvaluation.Props,
  > = $Osdk.Instance<DynamicsEvaluation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DynamicsEvaluation.Props = keyof DynamicsEvaluation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DynamicsEvaluation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DynamicsEvaluation';
  primaryKeyApiName: 'evaluationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DynamicsEvaluation.ObjectSet;
    props: DynamicsEvaluation.Props;
    linksType: DynamicsEvaluation.Links;
    strictProps: DynamicsEvaluation.StrictProps;
    requiredProps: 'evaluationId';
    apiName: 'DynamicsEvaluation';
    description: 'A scoring result produced by kotoba-lang/dynamics for a given entity or loop archetype.';
    displayName: 'Dynamics Evaluation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      interventions: $ObjectMetadata.Link<RankedIntervention, true>;
      observedEntity: $ObjectMetadata.Link<ObservedEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evaluationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationId'
       */
      evaluationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LeverageScore'
       */
      leverageScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopArchetype'
       */
      loopArchetype: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StructuralStrength'
       */
      structuralStrength: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.DynamicsEvaluation';
    status: 'ACTIVE';
    titleProperty: 'evaluationId';
    type: 'object';
    visibility: undefined;
  };
}

export const DynamicsEvaluation = {
  type: 'object',
  apiName: 'DynamicsEvaluation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evaluationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DynamicsEvaluation',
  },
} satisfies DynamicsEvaluation & { internalDoNotUseMetadata: { rid: string } } as DynamicsEvaluation;
