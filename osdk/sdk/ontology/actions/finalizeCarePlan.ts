import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeCarePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dailyCareHours: {
      displayName: 'DailyCareHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planTitle: {
      displayName: 'PlanTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewIntervalDays: {
      displayName: 'ReviewIntervalDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks a care plan as finalized after review, locking the plan from further edits and activating the care schedule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dailyCareHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewIntervalDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a care plan as finalized after review, locking the plan from further edits and activating the care schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeCarePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeCarePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a care plan as finalized after review, locking the plan from further edits and activating the care schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dailyCareHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} planTitle
 * @param {ActionParam.PrimitiveType<"integer">} reviewIntervalDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeCarePlan extends ActionDefinition<finalizeCarePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeCarePlan';
    description: 'Marks a care plan as finalized after review, locking the plan from further edits and activating the care schedule.';
    displayName: 'Finalize Care Plan';
    modifiedEntities: {
      CarePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeCarePlan.ParamsDefinition;
    rid: 'ri.action.finalize-care-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-care-plan';

    signatures: finalizeCarePlan.Signatures;
  };
  apiName: 'finalizeCarePlan';
  type: 'action';
  unsanitizedApiName: 'finalize-care-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeCarePlan: finalizeCarePlan = {
  apiName: 'finalizeCarePlan',
  type: 'action',
  unsanitizedApiName: 'finalize-care-plan',
  osdkMetadata: $osdkMetadata,
};
