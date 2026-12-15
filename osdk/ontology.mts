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
  description: "Common governed interface for cloud-itonami/app-itonami-port-actor under ADR-2608130100 and ADR-0093.",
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

export const objWorldPort = defineObject({
  apiName: "WorldPort",
  displayName: "World Port",
  pluralDisplayName: "World Ports",
  description: "A major world port registered in the port actor, identified by UN/LOCODE.",
  primaryKeyPropertyApiName: "portId",
  titlePropertyApiName: "portId",
  implementsInterfaces: interfaceMapping,
  properties: {
    portId: str(),
    portName: str(),
    countryCode: str(),
    region: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    portCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBerth = defineObject({
  apiName: "Berth",
  displayName: "Berth",
  pluralDisplayName: "Berths",
  description: "A physical berth within a world port where vessels can moor.",
  primaryKeyPropertyApiName: "berthId",
  titlePropertyApiName: "berthId",
  implementsInterfaces: interfaceMapping,
  properties: {
    berthId: str(),
    berthLabel: str(),
    maxVesselLengthMeters: dbl(),
    maxDraughtMeters: dbl(),
    isAvailable: bool(),
    portId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminal = defineObject({
  apiName: "Terminal",
  displayName: "Terminal",
  pluralDisplayName: "Terminals",
  description: "A cargo-handling terminal within a world port, partitioned by cargo type facet.",
  primaryKeyPropertyApiName: "terminalId",
  titlePropertyApiName: "terminalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    terminalId: str(),
    terminalName: str(),
    cargoType: str(),
    annualThroughputTeu: int(),
    operatingSince: ts(),
    portId: str(),
    berthId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselPortCall = defineObject({
  apiName: "VesselPortCall",
  displayName: "Vessel Port Call",
  pluralDisplayName: "Vessel Port Calls",
  description: "An event record of a vessel calling at a specific port, ingested from the vessel actor.",
  primaryKeyPropertyApiName: "portCallId",
  titlePropertyApiName: "portCallId",
  implementsInterfaces: interfaceMapping,
  properties: {
    portCallId: str(),
    vesselImo: str(),
    arrivalTime: ts(),
    departureTime: ts(),
    cargoTonnage: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A declarative plan defining which cells exist, their required attestations, and allowed effects when fully attested.",
  primaryKeyPropertyApiName: "cellPlanId",
  titlePropertyApiName: "cellPlanId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellPlanId: str(),
    cellName: str(),
    requiredGates: int(),
    currentGateStatus: str(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestation = defineObject({
  apiName: "Attestation",
  displayName: "Attestation",
  pluralDisplayName: "Attestations",
  description: "A single attestation gate that must be satisfied for a cell plan to transition from blocked to ready.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    gateIndex: int(),
    gateDescription: str(),
    isSatisfied: bool(),
    satisfiedAt: ts(),
    cellPlanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPortHasBerths = defineLink({
  apiName: "portHasBerths",
  one: {
    object: objWorldPort,
    metadata: {
      apiName: "berths",
      displayName: "berths",
      pluralDisplayName: "berths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBerth,
    metadata: {
      apiName: "port",
      displayName: "port",
      pluralDisplayName: "port",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "portId",
});

export const linkPortHasTerminals = defineLink({
  apiName: "portHasTerminals",
  one: {
    object: objWorldPort,
    metadata: {
      apiName: "terminals",
      displayName: "terminals",
      pluralDisplayName: "terminals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerminal,
    metadata: {
      apiName: "port",
      displayName: "port",
      pluralDisplayName: "port",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "portId",
});

export const linkVesselCallsAtPort = defineLink({
  apiName: "vesselCallsAtPort",
  one: {
    object: objVesselPortCall,
    metadata: {
      apiName: "portCalls",
      displayName: "portCalls",
      pluralDisplayName: "portCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldPort,
    metadata: {
      apiName: "port",
      displayName: "port",
      pluralDisplayName: "port",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "portCallId",
});

export const linkCellPlanRequiresAttestations = defineLink({
  apiName: "cellPlanRequiresAttestations",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestation,
    metadata: {
      apiName: "cellPlan",
      displayName: "cellPlan",
      pluralDisplayName: "cellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellPlanId",
});

export const linkBerthAssignedToTerminal = defineLink({
  apiName: "berthAssignedToTerminal",
  one: {
    object: objBerth,
    metadata: {
      apiName: "assignedBerths",
      displayName: "assignedBerths",
      pluralDisplayName: "assignedBerths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerminal,
    metadata: {
      apiName: "terminal",
      displayName: "terminal",
      pluralDisplayName: "terminal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "berthId",
});

export const actionRegisterWorldPort = defineCreateObjectAction({
  objectType: objWorldPort,
  apiName: "register-world-port",
  displayName: "Register World Port",
  description: "Registers a new world port into the registry with its UN/LOCODE, region facet, and initial operational status.",
  status: "active",
  parameterConfiguration: {
    portId: reqStr(),
    portName: reqStr(),
    countryCode: reqStr(),
    region: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCellGates = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "evaluate-cell-gates",
  displayName: "Evaluate Cell Gates",
  description: "Re-evaluates all 7 required attestation gates for a cell plan and transitions status to ready or blocked accordingly.",
  status: "active",
  parameterConfiguration: {
    cellPlanId: reqStr(),
    cellName: reqStr(),
    requiredGates: reqInt(),
    currentGateStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSatisfyAttestationGate = defineCreateObjectAction({
  objectType: objAttestation,
  apiName: "satisfy-attestation-gate",
  displayName: "Satisfy Attestation Gate",
  description: "Marks a single attestation gate as satisfied, recording the satisfaction timestamp.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    gateIndex: reqInt(),
    gateDescription: reqStr(),
    isSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVesselPortCall = defineCreateObjectAction({
  objectType: objVesselPortCall,
  apiName: "record-vessel-port-call",
  displayName: "Record Vessel Port Call",
  description: "Ingests a new vessel port-call event from the vessel actor, linking the call to a world port.",
  status: "active",
  parameterConfiguration: {
    portCallId: reqStr(),
    vesselImo: reqStr(),
    arrivalTime: reqTs(),
    departureTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateBerth = defineCreateObjectAction({
  objectType: objBerth,
  apiName: "deactivate-berth",
  displayName: "Deactivate Berth",
  description: "Sets a berth to unavailable, preventing new vessel assignments until reactivated.",
  status: "active",
  parameterConfiguration: {
    berthId: reqStr(),
    berthLabel: reqStr(),
    maxVesselLengthMeters: reqDbl(),
    maxDraughtMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
