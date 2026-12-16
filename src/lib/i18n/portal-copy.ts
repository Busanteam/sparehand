export type PortalCopy = {
  sampleLink: string;
  requestTitle: string;
  requestLead: string;
  company: string;
  contactName: string;
  email: string;
  feature: string;
  featurePlaceholder: string;
  users: string;
  usersPlaceholder: string;
  currentApproach: string;
  currentPlaceholder: string;
  constraints: string;
  constraintsPlaceholder: string;
  confidentialityTitle: string;
  confidentialityBody: string;
  agree: string;
  submit: string;
  sending: string;
  savedTitle: string;
  savedBody: string;
  codeLabel: string;
  copyCode: string;
  copied: string;
  goPortal: string;
  codeWarning: string;
  portalTitle: string;
  portalLead: string;
  unlockTitle: string;
  unlockLead: string;
  code: string;
  unlock: string;
  unlocking: string;
  badCode: string;
  statusLabel: string;
  statuses: Record<
    | "submitted"
    | "in_review"
    | "needs_info"
    | "verdict_ready"
    | "design_ready"
    | "building"
    | "declined"
    | "closed",
    string
  >;
  yourRequest: string;
  verdictTitle: string;
  designTitle: string;
  noVerdict: string;
  noDesign: string;
  messagesTitle: string;
  replyPlaceholder: string;
  sendReply: string;
  signOut: string;
  unavailable: string;
  verdicts: Record<
    "feasible" | "feasible_with_limits" | "not_feasible" | "needs_info",
    string
  >;
  designFields: Record<
    | "problem"
    | "users"
    | "modules"
    | "screens"
    | "data"
    | "outOfScope"
    | "phases"
    | "assumptions",
    string
  >;
  studioTitle: string;
  studioLead: string;
  studioPassword: string;
  studioSignIn: string;
  studioBadPassword: string;
  studioClosed: string;
  queue: string;
  emptyQueue: string;
  olderRequests: string;
  open: string;
  backQueue: string;
  ideaTitle: string;
  internalNotes: string;
  verdictLabel: string;
  summary: string;
  reasons: string;
  saveDraft: string;
  publishVerdict: string;
  publishDesign: string;
  markBuilding: string;
  markDeclined: string;
  markClosed: string;
  startReview: string;
  askCustomer: string;
  questionPlaceholder: string;
  confidentialBanner: string;
  notReady: string;
  failed: string;
};

export const portalEn: PortalCopy = {
  sampleLink: "Office sample",
  requestTitle: "Send a feature request",
  requestLead:
    "Describe the feature your company needs. SpareHand reviews whether it can be built, then designs the service and develops it with you.",
  company: "Company",
  contactName: "Your name",
  email: "Work email",
  feature: "Feature you need",
  featurePlaceholder: "What should the product do, and what problem does it solve?",
  users: "Who uses it",
  usersPlaceholder: "Roles, team size, and where they work.",
  currentApproach: "How you handle it today",
  currentPlaceholder: "Spreadsheets, another tool, or a manual process.",
  constraints: "Constraints",
  constraintsPlaceholder: "Data you already have, systems to keep, or anything that must stay out.",
  confidentialityTitle: "Your idea stays private",
  confidentialityBody:
    "This brief is visible only to your company and SpareHand. It is not shown to other companies, not published, and not sent to an AI provider. This is a product promise, not a patent filing or a lawyer-drafted NDA.",
  agree: "I understand SpareHand will not show this brief to other companies.",
  submit: "Submit privately",
  sending: "Submitting…",
  savedTitle: "Request received",
  savedBody:
    "Save this code. It is the only way back to your brief. The address bar will not contain it.",
  codeLabel: "Private access code",
  copyCode: "Copy code",
  copied: "Copied",
  goPortal: "Open my request",
  codeWarning: "If you lose this code, SpareHand cannot recreate it.",
  portalTitle: "Your request",
  portalLead: "Only the verdict and design SpareHand has delivered are shown here.",
  unlockTitle: "Open your request",
  unlockLead: "Use the email and private code from your submission. A wrong pair looks the same as a missing one.",
  code: "Private code",
  unlock: "Continue",
  unlocking: "Checking…",
  badCode: "That email and code do not match a request.",
  statusLabel: "Status",
  statuses: {
    submitted: "Submitted",
    in_review: "In review",
    needs_info: "Needs more detail",
    verdict_ready: "Verdict delivered",
    design_ready: "Design delivered",
    building: "In development",
    declined: "Not proceeding",
    closed: "Closed",
  },
  yourRequest: "What you asked for",
  verdictTitle: "Feasibility",
  designTitle: "Service design",
  noVerdict: "SpareHand has not delivered a verdict yet.",
  noDesign: "A service design appears here after SpareHand delivers it.",
  messagesTitle: "Questions on this request",
  replyPlaceholder: "Reply only about this request.",
  sendReply: "Send reply",
  signOut: "Lock this request",
  unavailable: "The private portal is not available right now.",
  verdicts: {
    feasible: "Feasible",
    feasible_with_limits: "Feasible with limits",
    not_feasible: "Not a fit",
    needs_info: "Needs more detail",
  },
  designFields: {
    problem: "Problem",
    users: "Users",
    modules: "Modules",
    screens: "Screens",
    data: "Data",
    outOfScope: "Out of scope",
    phases: "Build phases",
    assumptions: "Assumptions",
  },
  studioTitle: "Studio",
  studioLead: "Review a request, then deliver the verdict and design to that company only.",
  studioPassword: "Studio password",
  studioSignIn: "Enter studio",
  studioBadPassword: "That password was not accepted.",
  studioClosed: "Studio is closed until a server secret is configured.",
  queue: "Requests",
  emptyQueue: "No requests yet.",
  olderRequests: "Older requests",
  open: "Open",
  backQueue: "Back to requests",
  ideaTitle: "Idea",
  internalNotes: "Internal notes",
  verdictLabel: "Verdict",
  summary: "Summary",
  reasons: "Reasons",
  saveDraft: "Save draft",
  publishVerdict: "Deliver verdict",
  publishDesign: "Deliver design",
  markBuilding: "Mark in development",
  markDeclined: "Decline",
  markClosed: "Close",
  startReview: "Start review",
  askCustomer: "Ask this company",
  questionPlaceholder: "Question for this company only.",
  confidentialBanner:
    "This idea belongs to this engagement. Do not reuse it for another company.",
  notReady:
    "Deliver the text on screen. Development starts only after a feasible verdict and a design.",
  failed: "Something went wrong. Try again.",
};

export const portalKo: PortalCopy = {
  sampleLink: "사무 샘플",
  requestTitle: "기능 의뢰하기",
  requestLead:
    "회사에 필요한 기능을 적어 주세요. SpareHand가 구현 가능 여부를 검토한 뒤, 서비스를 설계하고 개발합니다.",
  company: "회사",
  contactName: "담당자 이름",
  email: "업무 이메일",
  feature: "필요한 기능",
  featurePlaceholder: "제품이 해야 할 일과, 그것이 푸는 문제를 적어 주세요.",
  users: "누가 쓰나요",
  usersPlaceholder: "역할, 인원, 일하는 장소.",
  currentApproach: "지금 처리하는 방식",
  currentPlaceholder: "스프레드시트, 다른 도구, 또는 수작업.",
  constraints: "제약",
  constraintsPlaceholder: "이미 있는 데이터, 유지해야 할 시스템, 빼야 할 범위.",
  confidentialityTitle: "아이디어는 비공개입니다",
  confidentialityBody:
    "이 의뢰는 귀사와 SpareHand만 볼 수 있습니다. 다른 회사에 보여 주지 않고, 공개하지 않으며, AI 제공사로 보내지 않습니다. 이것은 제품의 약속이며 특허 출원이나 변호사가 작성한 NDA를 대신하지 않습니다.",
  agree: "이 의뢰를 다른 회사에 보여 주지 않는다는 점을 이해했습니다.",
  submit: "비공개로 보내기",
  sending: "보내는 중…",
  savedTitle: "의뢰를 받았습니다",
  savedBody:
    "이 코드를 보관하세요. 의뢰로 다시 들어오는 유일한 방법이며, 주소에는 들어가지 않습니다.",
  codeLabel: "비공개 접속 코드",
  copyCode: "코드 복사",
  copied: "복사됨",
  goPortal: "내 의뢰 열기",
  codeWarning: "코드를 잃으면 SpareHand도 다시 만들 수 없습니다.",
  portalTitle: "내 의뢰",
  portalLead: "SpareHand가 전달한 판정과 설계안만 여기에 표시됩니다.",
  unlockTitle: "의뢰 열기",
  unlockLead: "접수할 때 쓴 이메일과 비공개 코드를 입력하세요. 틀린 조합은 없는 의뢰와 같게 보입니다.",
  code: "비공개 코드",
  unlock: "계속",
  unlocking: "확인 중…",
  badCode: "이메일과 코드가 의뢰와 맞지 않습니다.",
  statusLabel: "상태",
  statuses: {
    submitted: "접수됨",
    in_review: "검토 중",
    needs_info: "추가 정보 필요",
    verdict_ready: "판정 전달됨",
    design_ready: "설계안 전달됨",
    building: "개발 중",
    declined: "진행하지 않음",
    closed: "종료",
  },
  yourRequest: "요청하신 내용",
  verdictTitle: "구현 가능 여부",
  designTitle: "서비스 설계안",
  noVerdict: "아직 전달된 판정이 없습니다.",
  noDesign: "설계안은 SpareHand가 전달한 뒤에 여기에 나타납니다.",
  messagesTitle: "이 의뢰에 대한 질문",
  replyPlaceholder: "이 의뢰에 대한 답만 적어 주세요.",
  sendReply: "답변 보내기",
  signOut: "의뢰 잠그기",
  unavailable: "비공개 포털을 지금 사용할 수 없습니다.",
  verdicts: {
    feasible: "구현 가능",
    feasible_with_limits: "조건을 두면 구현 가능",
    not_feasible: "맞지 않음",
    needs_info: "정보가 더 필요함",
  },
  designFields: {
    problem: "해결할 일",
    users: "사용자",
    modules: "모듈",
    screens: "화면",
    data: "데이터",
    outOfScope: "범위 밖",
    phases: "구축 단계",
    assumptions: "전제",
  },
  studioTitle: "스튜디오",
  studioLead: "의뢰를 검토한 뒤, 판정과 설계안을 그 회사에만 전달합니다.",
  studioPassword: "스튜디오 비밀번호",
  studioSignIn: "스튜디오 입장",
  studioBadPassword: "비밀번호가 맞지 않습니다.",
  studioClosed: "서버 비밀이 설정되기 전에는 스튜디오가 닫혀 있습니다.",
  queue: "의뢰 목록",
  emptyQueue: "아직 의뢰가 없습니다.",
  olderRequests: "이전 의뢰",
  open: "열기",
  backQueue: "목록으로",
  ideaTitle: "아이디어",
  internalNotes: "내부 메모",
  verdictLabel: "판정",
  summary: "요약",
  reasons: "이유",
  saveDraft: "초안 저장",
  publishVerdict: "판정 전달",
  publishDesign: "설계안 전달",
  markBuilding: "개발 착수로 표시",
  markDeclined: "진행 안 함",
  markClosed: "종료",
  startReview: "검토 시작",
  askCustomer: "이 회사에 질문",
  questionPlaceholder: "이 회사에만 보이는 질문.",
  confidentialBanner: "이 아이디어는 이 의뢰 안에만 둡니다. 다른 회사 설계에 재사용하지 마세요.",
  notReady:
    "화면에 있는 내용을 전달하세요. 개발 착수는 구현 가능 판정과 설계안이 있을 때만 됩니다.",
  failed: "처리하지 못했습니다. 다시 시도하세요.",
};
