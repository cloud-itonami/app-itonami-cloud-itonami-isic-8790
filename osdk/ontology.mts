import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8790 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResidentIntake = defineObject({
  apiName: "ResidentIntake",
  displayName: "Resident Intake Record",
  pluralDisplayName: "Resident Intake Records",
  description: "A resident's initial intake record capturing personal details, care needs, and admission status for a residential care facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentName: str(),
    admissionDate: ts(),
    careLevel: str(),
    hasMedicalConditions: bool(),
    bedNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction residential-care and safeguarding regulatory assessment tied to a specific facility and assessment cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    findingsCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePlan = defineObject({
  apiName: "CarePlan",
  displayName: "Care Plan",
  pluralDisplayName: "Care Plans",
  description: "A finalized care plan for a resident detailing care activities, schedules, and responsible staff assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    effectiveDate: ts(),
    reviewIntervalDays: int(),
    isFinalized: bool(),
    dailyCareHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentReport = defineObject({
  apiName: "IncidentReport",
  displayName: "Incident Report",
  pluralDisplayName: "Incident Reports",
  description: "An incident report documenting an event at a residential care facility, including severity, response actions, and mandatory reporting status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentTitle: str(),
    occurredAt: ts(),
    severityLevel: str(),
    requiresMandatoryReport: bool(),
    responseTimeMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackgroundCheckScreening = defineObject({
  apiName: "BackgroundCheckScreening",
  displayName: "Background Check Screening",
  pluralDisplayName: "Background Check Screenings",
  description: "A background-check screening record for a staff member or volunteer working in residential care, tracking eligibility and clearance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningType: str(),
    initiatedAt: ts(),
    completedAt: ts(),
    isCleared: bool(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMandatoryReportObligation = defineObject({
  apiName: "MandatoryReportObligation",
  displayName: "Mandatory Report Obligation",
  pluralDisplayName: "Mandatory Report Obligations",
  description: "A screening record tracking whether a mandatory report to a regulatory authority is required and its submission status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationType: str(),
    triggeredAt: ts(),
    submittedAt: ts(),
    isSubmitted: bool(),
    deadlineDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentHasCarePlan = defineLink({
  apiName: "residentHasCarePlan",
  one: {
    object: objResidentIntake,
    metadata: {
      apiName: "carePlans",
      displayName: "carePlans",
      pluralDisplayName: "carePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePlan,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentTriggersObligation = defineLink({
  apiName: "incidentTriggersObligation",
  one: {
    object: objIncidentReport,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMandatoryReportObligation,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityHasAssessment = defineLink({
  apiName: "facilityHasAssessment",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentIntake,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffHasScreening = defineLink({
  apiName: "staffHasScreening",
  one: {
    object: objBackgroundCheckScreening,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePlan,
    metadata: {
      apiName: "carePlan",
      displayName: "carePlan",
      pluralDisplayName: "carePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCoversIncident = defineLink({
  apiName: "assessmentCoversIncident",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessmentsViaAssessmentCoversIncident",
      displayName: "assessmentsViaAssessmentCoversIncident",
      pluralDisplayName: "assessmentsViaAssessmentCoversIncident",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentReport,
    metadata: {
      apiName: "incident",
      displayName: "incident",
      pluralDisplayName: "incident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdmitResident = defineCreateObjectAction({
  objectType: objResidentIntake,
  apiName: "admit-resident",
  displayName: "Admit Resident",
  description: "Creates a new resident intake record, assigns a bed, and sets the initial care level based on assessment criteria.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residentName: reqStr(),
    admissionDate: reqTs(),
    careLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeCarePlan = defineCreateObjectAction({
  objectType: objCarePlan,
  apiName: "finalize-care-plan",
  displayName: "Finalize Care Plan",
  description: "Marks a care plan as finalized after review, locking the plan from further edits and activating the care schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    effectiveDate: reqTs(),
    reviewIntervalDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMandatoryReport = defineCreateObjectAction({
  objectType: objMandatoryReportObligation,
  apiName: "submit-mandatory-report",
  displayName: "Submit Mandatory Report",
  description: "Records the submission of a mandatory report to the regulatory authority and updates the obligation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationType: reqStr(),
    triggeredAt: reqTs(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClearBackgroundCheck = defineCreateObjectAction({
  objectType: objBackgroundCheckScreening,
  apiName: "clear-background-check",
  displayName: "Clear Background Check",
  description: "Marks a background check as completed and cleared, enabling the individual to begin care duties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningType: reqStr(),
    initiatedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateIncident = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "escalate-incident",
  displayName: "Escalate Incident",
  description: "Escalates an incident report to a higher severity level and triggers mandatory report obligation screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    occurredAt: reqTs(),
    severityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
