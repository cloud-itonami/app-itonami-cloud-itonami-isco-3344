export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3344" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-334-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.medicalsecretarialschedulingfiling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3344" as const;
export const ONTOLOGY_DISPLAY_NAME = "Medical Secretarial Scheduling & Filing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent medical secretarial scheduling and filing coordination practice governed by a governor-gated actor that manages appointment coordination and chart-filing-status logistics." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/medical-secretarial-scheduling-filing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppointmentSlot": "slotId",
  "ChartFilingRecord": "filingId",
  "GovernorPolicy": "policyId",
  "PracticeOffice": "officeId",
  "ActorExecutionLog": "logId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-appointment-slot": {
    "objectType": "AppointmentSlot",
    "primaryKey": "slotId"
  },
  "update-chart-filing-status": {
    "objectType": "ChartFilingRecord",
    "primaryKey": "filingId"
  },
  "toggle-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "register-practice-office": {
    "objectType": "PracticeOffice",
    "primaryKey": "officeId"
  },
  "log-actor-state-transition": {
    "objectType": "ActorExecutionLog",
    "primaryKey": "logId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
