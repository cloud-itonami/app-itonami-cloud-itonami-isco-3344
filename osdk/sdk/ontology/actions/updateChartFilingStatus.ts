import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateChartFilingStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chartReference: {
      displayName: 'ChartReference';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingId: {
      displayName: 'FilingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingStatus: {
      displayName: 'FilingStatus';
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
    isOverdue: {
      displayName: 'IsOverdue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    officeId: {
      displayName: 'OfficeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slotId: {
      displayName: 'SlotId';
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
   * Updates the filing status of a patient chart record and refreshes the last-updated timestamp.
   */
  export interface Params {
    readonly chartReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingId: ActionParam.PrimitiveType<'string'>;

    readonly filingStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverdue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated: ActionParam.PrimitiveType<'timestamp'>;

    readonly officeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly slotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the filing status of a patient chart record and refreshes the last-updated timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateChartFilingStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateChartFilingStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the filing status of a patient chart record and refreshes the last-updated timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chartReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingId
 * @param {ActionParam.PrimitiveType<"string">} filingStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverdue]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdated
 * @param {ActionParam.PrimitiveType<"string">} [officeId]
 * @param {ActionParam.PrimitiveType<"string">} [slotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateChartFilingStatus extends ActionDefinition<updateChartFilingStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateChartFilingStatus';
    description: 'Updates the filing status of a patient chart record and refreshes the last-updated timestamp.';
    displayName: 'Update Chart Filing Status';
    modifiedEntities: {
      ChartFilingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateChartFilingStatus.ParamsDefinition;
    rid: 'ri.action.update-chart-filing-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-chart-filing-status';

    signatures: updateChartFilingStatus.Signatures;
  };
  apiName: 'updateChartFilingStatus';
  type: 'action';
  unsanitizedApiName: 'update-chart-filing-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateChartFilingStatus: updateChartFilingStatus = {
  apiName: 'updateChartFilingStatus',
  type: 'action',
  unsanitizedApiName: 'update-chart-filing-status',
  osdkMetadata: $osdkMetadata,
};
