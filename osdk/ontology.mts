import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAppointmentSlot = defineObject({
  apiName: "AppointmentSlot",
  displayName: "Appointment Slot",
  pluralDisplayName: "Appointment Slots",
  description: "A scheduled appointment slot managed by the medical secretarial scheduling robot.",
  primaryKeyPropertyApiName: "slotId",
  titlePropertyApiName: "slotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    slotId: str(),
    scheduledDate: ts(),
    durationMinutes: int(),
    status: str(),
    isConfirmed: bool(),
    officeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChartFilingRecord = defineObject({
  apiName: "ChartFilingRecord",
  displayName: "Chart Filing Record",
  pluralDisplayName: "Chart Filing Records",
  description: "A record tracking the filing status and logistics of a patient chart.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    chartReference: str(),
    filingStatus: str(),
    lastUpdated: ts(),
    isOverdue: bool(),
    officeId: str(),
    slotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the MedicalSecretaryGovernor to gate actor decisions.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    ruleName: str(),
    severity: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeOffice = defineObject({
  apiName: "PracticeOffice",
  displayName: "Practice Office",
  pluralDisplayName: "Practice Offices",
  description: "An independent medical secretarial scheduling and filing coordination practice office.",
  primaryKeyPropertyApiName: "officeId",
  titlePropertyApiName: "officeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    officeId: str(),
    officeName: str(),
    licenseType: str(),
    isActive: bool(),
    foundedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorExecutionLog = defineObject({
  apiName: "ActorExecutionLog",
  displayName: "Actor Execution Log",
  pluralDisplayName: "Actor Execution Logs",
  description: "An audit log entry recording each step of the MedicalSecretaryActor state-graph execution.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    graphState: str(),
    timestamp: ts(),
    isApproved: bool(),
    escalationLevel: int(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeOfficeHasAppointmentSlots = defineLink({
  apiName: "practiceOfficeHasAppointmentSlots",
  one: {
    object: objPracticeOffice,
    metadata: {
      apiName: "appointmentSlots",
      displayName: "appointmentSlots",
      pluralDisplayName: "appointmentSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppointmentSlot,
    metadata: {
      apiName: "practiceOffice",
      displayName: "practiceOffice",
      pluralDisplayName: "practiceOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "officeId",
});

export const linkPracticeOfficeHasChartFilingRecords = defineLink({
  apiName: "practiceOfficeHasChartFilingRecords",
  one: {
    object: objPracticeOffice,
    metadata: {
      apiName: "chartFilingRecords",
      displayName: "chartFilingRecords",
      pluralDisplayName: "chartFilingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChartFilingRecord,
    metadata: {
      apiName: "practiceOffice",
      displayName: "practiceOffice",
      pluralDisplayName: "practiceOffice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "officeId",
});

export const linkGovernorPolicyGovernsActorExecution = defineLink({
  apiName: "governorPolicyGovernsActorExecution",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "actorExecutionLogs",
      displayName: "actorExecutionLogs",
      pluralDisplayName: "actorExecutionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorExecutionLog,
    metadata: {
      apiName: "governorPolicy",
      displayName: "governorPolicy",
      pluralDisplayName: "governorPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkAppointmentSlotRelatedToChartFiling = defineLink({
  apiName: "appointmentSlotRelatedToChartFiling",
  one: {
    object: objAppointmentSlot,
    metadata: {
      apiName: "chartFilingRecords",
      displayName: "chartFilingRecords",
      pluralDisplayName: "chartFilingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChartFilingRecord,
    metadata: {
      apiName: "appointmentSlot",
      displayName: "appointmentSlot",
      pluralDisplayName: "appointmentSlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "slotId",
});

export const actionConfirmAppointmentSlot = defineCreateObjectAction({
  objectType: objAppointmentSlot,
  apiName: "confirm-appointment-slot",
  displayName: "Confirm Appointment Slot",
  description: "Confirms a pending appointment slot, updating its status and setting the confirmed flag.",
  status: "active",
  parameterConfiguration: {
    slotId: reqStr(),
    scheduledDate: reqTs(),
    durationMinutes: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateChartFilingStatus = defineCreateObjectAction({
  objectType: objChartFilingRecord,
  apiName: "update-chart-filing-status",
  displayName: "Update Chart Filing Status",
  description: "Updates the filing status of a patient chart record and refreshes the last-updated timestamp.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    chartReference: reqStr(),
    filingStatus: reqStr(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "toggle-governor-policy",
  displayName: "Toggle Governor Policy",
  description: "Activates or deactivates a governor policy rule to gate or ungate actor decisions.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    ruleName: reqStr(),
    severity: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPracticeOffice = defineCreateObjectAction({
  objectType: objPracticeOffice,
  apiName: "register-practice-office",
  displayName: "Register Practice Office",
  description: "Registers a new independent medical secretarial practice office in the ontology.",
  status: "active",
  parameterConfiguration: {
    officeId: reqStr(),
    officeName: reqStr(),
    licenseType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogActorStateTransition = defineCreateObjectAction({
  objectType: objActorExecutionLog,
  apiName: "log-actor-state-transition",
  displayName: "Log Actor State Transition",
  description: "Records a state-graph transition in the MedicalSecretaryActor execution audit log.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    graphState: reqStr(),
    timestamp: reqTs(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
