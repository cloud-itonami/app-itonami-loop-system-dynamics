import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rankIntervention {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    expectedImpact: {
      displayName: 'ExpectedImpact';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interventionDescription: {
      displayName: 'InterventionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interventionId: {
      displayName: 'InterventionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rank: {
      displayName: 'Rank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetEntityType: {
      displayName: 'TargetEntityType';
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
   * Assigns a rank and expected impact score to a proposed intervention based on dynamics evaluation results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedImpact?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interventionDescription: ActionParam.PrimitiveType<'string'>;

    readonly interventionId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rank: ActionParam.PrimitiveType<'integer'>;

    readonly targetEntityType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a rank and expected impact score to a proposed intervention based on dynamics evaluation results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rankIntervention.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rankIntervention.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a rank and expected impact score to a proposed intervention based on dynamics evaluation results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [expectedImpact]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interventionDescription
 * @param {ActionParam.PrimitiveType<"string">} interventionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedAt]
 * @param {ActionParam.PrimitiveType<"integer">} rank
 * @param {ActionParam.PrimitiveType<"string">} [targetEntityType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rankIntervention extends ActionDefinition<rankIntervention.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rankIntervention';
    description: 'Assigns a rank and expected impact score to a proposed intervention based on dynamics evaluation results.';
    displayName: 'Rank Intervention';
    modifiedEntities: {
      RankedIntervention: {
        created: true;
        modified: false;
      };
    };
    parameters: rankIntervention.ParamsDefinition;
    rid: 'ri.action.rank-intervention';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rank-intervention';

    signatures: rankIntervention.Signatures;
  };
  apiName: 'rankIntervention';
  type: 'action';
  unsanitizedApiName: 'rank-intervention';
  osdkMetadata: typeof $osdkMetadata;
}

export const rankIntervention: rankIntervention = {
  apiName: 'rankIntervention',
  type: 'action',
  unsanitizedApiName: 'rank-intervention',
  osdkMetadata: $osdkMetadata,
};
