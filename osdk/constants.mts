export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8790" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-879-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialcare8790" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8790" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Residential Care Activities Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 8790 residential-care operations covering resident intake, regulatory assessment, safeguarding, care-plan finalization, and incident response." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-care-8790-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "CarePlan": "entityId",
  "IncidentReport": "entityId",
  "BackgroundCheckScreening": "entityId",
  "MandatoryReportObligation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-resident": {
    "objectType": "ResidentIntake",
    "primaryKey": "entityId"
  },
  "finalize-care-plan": {
    "objectType": "CarePlan",
    "primaryKey": "entityId"
  },
  "submit-mandatory-report": {
    "objectType": "MandatoryReportObligation",
    "primaryKey": "entityId"
  },
  "clear-background-check": {
    "objectType": "BackgroundCheckScreening",
    "primaryKey": "entityId"
  },
  "escalate-incident": {
    "objectType": "IncidentReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
