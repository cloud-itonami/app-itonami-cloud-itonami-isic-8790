import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateIncident {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentTitle: {
      displayName: 'IncidentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresMandatoryReport: {
      displayName: 'RequiresMandatoryReport';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseTimeMinutes: {
      displayName: 'ResponseTimeMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Escalates an incident report to a higher severity level and triggers mandatory report obligation screening.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentTitle: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresMandatoryReport?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseTimeMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates an incident report to a higher severity level and triggers mandatory report obligation screening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates an incident report to a higher severity level and triggers mandatory report obligation screening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} incidentTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresMandatoryReport]
 * @param {ActionParam.PrimitiveType<"integer">} [responseTimeMinutes]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateIncident extends ActionDefinition<escalateIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateIncident';
    description: 'Escalates an incident report to a higher severity level and triggers mandatory report obligation screening.';
    displayName: 'Escalate Incident';
    modifiedEntities: {
      IncidentReport: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateIncident.ParamsDefinition;
    rid: 'ri.action.escalate-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-incident';

    signatures: escalateIncident.Signatures;
  };
  apiName: 'escalateIncident';
  type: 'action';
  unsanitizedApiName: 'escalate-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateIncident: escalateIncident = {
  apiName: 'escalateIncident',
  type: 'action',
  unsanitizedApiName: 'escalate-incident',
  osdkMetadata: $osdkMetadata,
};
