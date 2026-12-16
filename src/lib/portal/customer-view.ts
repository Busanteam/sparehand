export type PortalStatus =
  | "submitted"
  | "in_review"
  | "needs_info"
  | "verdict_ready"
  | "design_ready"
  | "building"
  | "declined"
  | "closed";

export type VerdictValue =
  | "feasible"
  | "feasible_with_limits"
  | "not_feasible"
  | "needs_info";

export type ServiceDesign = {
  problem: string;
  users: string;
  modules: string;
  screens: string;
  data: string;
  outOfScope: string;
  phases: string;
  assumptions: string;
};

export type PortalMessage = {
  id: number;
  author: "customer" | "studio";
  body: string;
  createdAt: string;
};

export type CustomerPayload = {
  id: number;
  companyName: string;
  contactName: string;
  email: string;
  featureDetail: string;
  usersDescription: string;
  currentApproach: string;
  constraints: string;
  status: PortalStatus;
  createdAt: string;
  verdict: {
    verdict: VerdictValue;
    summary: string;
    reasons: string;
    publishedAt: string;
  } | null;
  design: (ServiceDesign & { publishedAt: string }) | null;
  messages: PortalMessage[];
};

export type StudioListItem = {
  id: number;
  companyName: string;
  status: PortalStatus;
  createdAt: string;
};

export type StudioDetail = CustomerPayload & {
  notes: string;
  verdictDraft: {
    verdict: VerdictValue;
    summary: string;
    reasons: string;
  } | null;
  designDraft: ServiceDesign | null;
};

/** Customer responses contain published verdicts and designs only. */
export function shapeCustomerPayload(raw: {
  id: number;
  companyName: string;
  contactName: string;
  email: string;
  featureDetail: string;
  usersDescription: string;
  currentApproach: string;
  constraints: string;
  status: PortalStatus;
  createdAt: string;
  verdictDraft: { verdict: VerdictValue; summary: string; reasons: string } | null;
  verdictPublished: CustomerPayload["verdict"];
  designDraft: ServiceDesign | null;
  designPublished: CustomerPayload["design"];
  notes: string | null;
  messages: PortalMessage[];
}): CustomerPayload {
  return {
    id: raw.id,
    companyName: raw.companyName,
    contactName: raw.contactName,
    email: raw.email,
    featureDetail: raw.featureDetail,
    usersDescription: raw.usersDescription,
    currentApproach: raw.currentApproach,
    constraints: raw.constraints,
    status: raw.status,
    createdAt: raw.createdAt,
    verdict: raw.verdictPublished,
    design: raw.designPublished,
    messages: raw.messages.map((message) => ({
      id: message.id,
      author: message.author,
      body: message.body,
      createdAt: message.createdAt,
    })),
  };
}

/** Queue rows omit the idea so a list view cannot leak it. */
export function toStudioListItem(row: {
  id: number;
  companyName: string;
  status: PortalStatus;
  createdAt: string;
  featureDetail?: string;
}): StudioListItem {
  return {
    id: row.id,
    companyName: row.companyName,
    status: row.status,
    createdAt: row.createdAt,
  };
}
