export const REPO_FULL_NAME = "cloud-itonami/app-itonami-port-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-port-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.portactorregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPortActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "World Port Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the port actor: a registry of major world ports with berths, terminals, and vessel port-calls, governed by a declarative cell-plan gate model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/port-actor-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorldPort": "portId",
  "Berth": "berthId",
  "Terminal": "terminalId",
  "VesselPortCall": "portCallId",
  "CellPlan": "cellPlanId",
  "Attestation": "attestationId"
} as const;
export const ACTION_BINDINGS = {
  "register-world-port": {
    "objectType": "WorldPort",
    "primaryKey": "portId"
  },
  "evaluate-cell-gates": {
    "objectType": "CellPlan",
    "primaryKey": "cellPlanId"
  },
  "satisfy-attestation-gate": {
    "objectType": "Attestation",
    "primaryKey": "attestationId"
  },
  "record-vessel-port-call": {
    "objectType": "VesselPortCall",
    "primaryKey": "portCallId"
  },
  "deactivate-berth": {
    "objectType": "Berth",
    "primaryKey": "berthId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
