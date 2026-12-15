import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncPeerAssociationRules {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    associationName: {
      displayName: 'AssociationName';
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
    harmonizationLevel: {
      displayName: 'HarmonizationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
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
   * Initiates a synchronization of rule catalogs between the SBA and a peer association, creating harmonization records.
   */
  export interface Params {
    readonly associationName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harmonizationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a synchronization of rule catalogs between the SBA and a peer association, creating harmonization records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncPeerAssociationRules.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncPeerAssociationRules.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a synchronization of rule catalogs between the SBA and a peer association, creating harmonization records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} associationName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [harmonizationLevel]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncPeerAssociationRules extends ActionDefinition<syncPeerAssociationRules.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncPeerAssociationRules';
    description: 'Initiates a synchronization of rule catalogs between the SBA and a peer association, creating harmonization records.';
    displayName: 'Sync Peer Association Rules';
    modifiedEntities: {
      IsonamiPeerAssociation: {
        created: true;
        modified: false;
      };
    };
    parameters: syncPeerAssociationRules.ParamsDefinition;
    rid: 'ri.action.sync-peer-association-rules';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-peer-association-rules';

    signatures: syncPeerAssociationRules.Signatures;
  };
  apiName: 'syncPeerAssociationRules';
  type: 'action';
  unsanitizedApiName: 'sync-peer-association-rules';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncPeerAssociationRules: syncPeerAssociationRules = {
  apiName: 'syncPeerAssociationRules',
  type: 'action',
  unsanitizedApiName: 'sync-peer-association-rules',
  osdkMetadata: $osdkMetadata,
};
