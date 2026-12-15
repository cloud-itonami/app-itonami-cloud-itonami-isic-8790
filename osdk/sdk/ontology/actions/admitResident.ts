import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitResident {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionDate: {
      displayName: 'AdmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bedNumber: {
      displayName: 'BedNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    careLevel: {
      displayName: 'CareLevel';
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
    hasMedicalConditions: {
      displayName: 'HasMedicalConditions';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    residentName: {
      displayName: 'ResidentName';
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
   * Creates a new resident intake record, assigns a bed, and sets the initial care level based on assessment criteria.
   */
  export interface Params {
    readonly admissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly bedNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly careLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasMedicalConditions?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly residentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new resident intake record, assigns a bed, and sets the initial care level based on assessment criteria.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitResident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitResident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new resident intake record, assigns a bed, and sets the initial care level based on assessment criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} admissionDate
 * @param {ActionParam.PrimitiveType<"integer">} [bedNumber]
 * @param {ActionParam.PrimitiveType<"string">} careLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasMedicalConditions]
 * @param {ActionParam.PrimitiveType<"string">} residentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitResident extends ActionDefinition<admitResident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitResident';
    description: 'Creates a new resident intake record, assigns a bed, and sets the initial care level based on assessment criteria.';
    displayName: 'Admit Resident';
    modifiedEntities: {
      ResidentIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: admitResident.ParamsDefinition;
    rid: 'ri.action.admit-resident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-resident';

    signatures: admitResident.Signatures;
  };
  apiName: 'admitResident';
  type: 'action';
  unsanitizedApiName: 'admit-resident';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitResident: admitResident = {
  apiName: 'admitResident',
  type: 'action',
  unsanitizedApiName: 'admit-resident',
  osdkMetadata: $osdkMetadata,
};
