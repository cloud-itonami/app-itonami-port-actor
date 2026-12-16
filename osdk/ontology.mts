import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorldPort = defineObject({
  apiName: "WorldPort",
  displayName: "World Port",
  pluralDisplayName: "World Ports",
  description: "A major world port registered in the port actor, identified by UN/LOCODE and geographic coordinates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unLocode: str(),
    portName: str(),
    latitude: dbl(),
    longitude: dbl(),
    regionFacet: str(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminal = defineObject({
  apiName: "Terminal",
  displayName: "Terminal",
  pluralDisplayName: "Terminals",
  description: "A terminal within a world port, handling specific cargo types and operating under terminal authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terminalCode: str(),
    terminalName: str(),
    cargoTypeFacet: str(),
    operatingStatus: str(),
    capacitySlots: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBerth = defineObject({
  apiName: "Berth",
  displayName: "Berth",
  pluralDisplayName: "Berths",
  description: "A physical berth within a terminal where vessels moor for cargo operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    berthCode: str(),
    berthLengthMeters: dbl(),
    maxDraughtMeters: dbl(),
    isDeactivated: bool(),
    deactivationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselPortCall = defineObject({
  apiName: "VesselPortCall",
  displayName: "Vessel Port Call",
  pluralDisplayName: "Vessel Port Calls",
  description: "A record of a vessel calling at a world port, fed by port-call events from the vessel actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselImo: str(),
    arrivalTimestamp: ts(),
    departureTimestamp: ts(),
    cargoTonnes: dbl(),
    callStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A declarative plan defining which cells exist, which attestations each cell demands, and what effects a fully attested cell may emit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: str(),
    requiredGateCount: int(),
    planTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestation = defineObject({
  apiName: "Attestation",
  displayName: "Attestation",
  pluralDisplayName: "Attestations",
  description: "An attestation record that satisfies a specific gate requirement within a cell plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateIndex: int(),
    attestationDigest: str(),
    isSatisfied: bool(),
    satisfiedTimestamp: ts(),
    issuerActorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorldPortHasTerminals = defineLink({
  apiName: "worldPortHasTerminals",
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
      apiName: "parentPort",
      displayName: "parentPort",
      pluralDisplayName: "parentPort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerminalHasBerths = defineLink({
  apiName: "terminalHasBerths",
  one: {
    object: objTerminal,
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
      apiName: "parentTerminal",
      displayName: "parentTerminal",
      pluralDisplayName: "parentTerminal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselPortCallAtWorldPort = defineLink({
  apiName: "vesselPortCallAtWorldPort",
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
      apiName: "calledPort",
      displayName: "calledPort",
      pluralDisplayName: "calledPort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanRequiresAttestations = defineLink({
  apiName: "cellPlanRequiresAttestations",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestation,
    metadata: {
      apiName: "governingPlan",
      displayName: "governingPlan",
      pluralDisplayName: "governingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselPortCallUsesBerth = defineLink({
  apiName: "vesselPortCallUsesBerth",
  one: {
    object: objVesselPortCall,
    metadata: {
      apiName: "assignedCalls",
      displayName: "assignedCalls",
      pluralDisplayName: "assignedCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBerth,
    metadata: {
      apiName: "usedBerth",
      displayName: "usedBerth",
      pluralDisplayName: "usedBerth",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "portActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "portActorGovernedRecords",
      displayName: "portActorGovernedRecords",
      pluralDisplayName: "portActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldPort,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "portActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "portActorDomainItems",
      displayName: "portActorDomainItems",
      pluralDisplayName: "portActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorldPort,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterWorldPort = defineCreateObjectAction({
  objectType: objWorldPort,
  apiName: "register-world-port",
  displayName: "Register World Port",
  description: "Registers a new world port in the port actor with UN/LOCODE, coordinates, and region facet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unLocode: reqStr(),
    portName: reqStr(),
    latitude: reqDbl(),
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
  description: "Marks a berth as deactivated, preventing new vessel assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    berthCode: reqStr(),
    berthLengthMeters: reqDbl(),
    maxDraughtMeters: reqDbl(),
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
  description: "Records a vessel port call event fed from the vessel actor, linking the call to a world port and berth.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselImo: reqStr(),
    arrivalTimestamp: reqTs(),
    departureTimestamp: reqTs(),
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
  description: "Evaluates all 7 required gates for a cell plan and determines whether the plan is fully attested.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planVersion: reqStr(),
    requiredGateCount: reqInt(),
    planTimestamp: reqTs(),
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
  description: "Marks a specific attestation gate as satisfied with a cryptographic digest and issuer identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateIndex: reqInt(),
    attestationDigest: reqStr(),
    isSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
