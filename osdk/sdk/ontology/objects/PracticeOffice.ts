import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppointmentSlot } from './AppointmentSlot.js';
import type { ChartFilingRecord } from './ChartFilingRecord.js';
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

export namespace PracticeOffice {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foundedDate'
    | 'governanceStatus'
    | 'isActive'
    | 'licenseType'
    | 'officeId'
    | 'officeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appointmentSlots: AppointmentSlot.ObjectSet;
    readonly chartFilingRecords: ChartFilingRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'FoundedDate'
     */
    readonly foundedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficeId'
     */
    readonly officeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OfficeName'
     */
    readonly officeName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PracticeOffice, PracticeOffice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PracticeOffice.Props = keyof PracticeOffice.Props,
  > = $Osdk.Instance<PracticeOffice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PracticeOffice.Props = keyof PracticeOffice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PracticeOffice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PracticeOffice';
  primaryKeyApiName: 'officeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PracticeOffice.ObjectSet;
    props: PracticeOffice.Props;
    linksType: PracticeOffice.Links;
    strictProps: PracticeOffice.StrictProps;
    requiredProps: 'officeId';
    apiName: 'PracticeOffice';
    description: 'An independent medical secretarial scheduling and filing coordination practice office.';
    displayName: 'Practice Office';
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
      appointmentSlots: $ObjectMetadata.Link<AppointmentSlot, true>;
      chartFilingRecords: $ObjectMetadata.Link<ChartFilingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'officeId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FoundedDate'
       */
      foundedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficeId'
       */
      officeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficeName'
       */
      officeName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PracticeOffice';
    status: 'ACTIVE';
    titleProperty: 'officeId';
    type: 'object';
    visibility: undefined;
  };
}

export const PracticeOffice = {
  type: 'object',
  apiName: 'PracticeOffice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'officeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PracticeOffice',
  },
} satisfies PracticeOffice & { internalDoNotUseMetadata: { rid: string } } as PracticeOffice;
