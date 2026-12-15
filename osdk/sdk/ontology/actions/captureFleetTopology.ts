import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureFleetTopology {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isConsistent: {
      displayName: 'IsConsistent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    syncLagSeconds: {
      displayName: 'SyncLagSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    topologizedAt: {
      displayName: 'TopologizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    topologyId: {
      displayName: 'TopologyId';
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
   * Captures a point-in-time snapshot of fleet synchronization topology including node counts, edge counts, and sync lag metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsistent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly syncLagSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly topologizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly topologyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Captures a point-in-time snapshot of fleet synchronization topology including node counts, edge counts, and sync lag metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureFleetTopology.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureFleetTopology.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Captures a point-in-time snapshot of fleet synchronization topology including node counts, edge counts, and sync lag metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} edgeCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsistent]
 * @param {ActionParam.PrimitiveType<"integer">} nodeCount
 * @param {ActionParam.PrimitiveType<"integer">} [syncLagSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [topologizedAt]
 * @param {ActionParam.PrimitiveType<"string">} topologyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureFleetTopology extends ActionDefinition<captureFleetTopology.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureFleetTopology';
    description: 'Captures a point-in-time snapshot of fleet synchronization topology including node counts, edge counts, and sync lag metrics.';
    displayName: 'Capture Fleet Topology';
    modifiedEntities: {
      FleetSyncTopology: {
        created: true;
        modified: false;
      };
    };
    parameters: captureFleetTopology.ParamsDefinition;
    rid: 'ri.action.capture-fleet-topology';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-fleet-topology';

    signatures: captureFleetTopology.Signatures;
  };
  apiName: 'captureFleetTopology';
  type: 'action';
  unsanitizedApiName: 'capture-fleet-topology';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureFleetTopology: captureFleetTopology = {
  apiName: 'captureFleetTopology',
  type: 'action',
  unsanitizedApiName: 'capture-fleet-topology',
  osdkMetadata: $osdkMetadata,
};
