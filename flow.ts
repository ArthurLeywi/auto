// ============================================================================
// NODE TYPES
// ============================================================================

export type FlowNodeType =
  | "start"
  | "text"
  | "media"
  | "text-button"
  | "media-button"
  | "list"
  | "condition"
  | "delay"
  | "ask-question"
  | "set-variable"
  | "add-tag"
  | "template"
  | "goal";

export interface FlowNodePosition {
  x: number;
  y: number;
}

export interface FlowNodeData {
  // Common
  label?: string;
  
  // Text node
  text?: string;
  
  // Media node
  mediaType?: "image" | "video" | "document" | "audio";
  mediaUrl?: string;
  mediaId?: string;
  caption?: string;
  filename?: string;
  
  // Button node
  buttons?: FlowButton[];
  interactiveButtonsHeader?: { type: string; text: string };
  interactiveButtonsFooter?: string;
  
  // List node
  listHeader?: string;
  listBody?: string;
  listFooter?: string;
  listButton?: string;
  listSections?: FlowListSection[];
  headerText?: string;
  bodyText?: string;
  buttonText?: string;
  listItems?: string[];
  
  // Condition node
  conditionType?: "tag" | "variable" | "custom" | "keyword";
  conditionValue?: string;
  conditions?: FlowCondition[];
  matchType?: "all" | "any";
  
  // Delay node
  delayValue?: number;
  delayUnit?: "minutes" | "hours" | "days";
  delayType?: "duration" | "specific";
  specificTime?: string;
  specificDate?: string;
  
  // Question node
  questionText?: string;
  customField?: string;
  validationType?: string;
  isMediaAccepted?: boolean;
  expectedAnswers?: string[];
  
  // Variable node
  variableName?: string;
  variableValue?: string;
  variableType?: string;
  
  // Tag node
  tagId?: string;
  tagName?: string;
  
  // Template node
  templateId?: string;
  templateName?: string;
  templateVariables?: string;
  selectedTemplate?: unknown;
  
  // Goal node
  goalName?: string;
  goalDescription?: string;
  goalType?: string;
  
  // Start node triggers
  keywords?: string[];
  regex?: string;
  caseSensitive?: boolean;
}

export interface FlowNode {
  id: string;
  type: FlowNodeType;
  position: FlowNodePosition;
  data: FlowNodeData;
}

// ============================================================================
// EDGE TYPES
// ============================================================================

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  type?: string;
  animated?: boolean;
}

// ============================================================================
// BUTTON & LIST TYPES
// ============================================================================

export interface FlowButton {
  id: string;
  text: string;
  title?: string;
  buttonText?: string;
  nodeResultId?: string;
}

export interface FlowListSection {
  title: string;
  rows: FlowListRow[];
}

export interface FlowListRow {
  id: string;
  title: string;
  description?: string;
}

export interface FlowCondition {
  field: string;
  operator: "equals" | "contains" | "startsWith" | "endsWith" | "exists";
  value: string;
}

// ============================================================================
// TRIGGER CONFIG
// ============================================================================

export interface TriggerConfig {
  keywords: string[];
  regex: string;
  caseSensitive: boolean;
}

// ============================================================================
// FLOW ENTITY
// ============================================================================

export interface Flow {
  id: string;
  name: string;
  description?: string;
  status: "active" | "inactive" | "draft";
  nodes: FlowNode[];
  edges: FlowEdge[];
  triggerConfig?: TriggerConfig;
  createdAt: string;
  updatedAt?: string;
}

// ============================================================================
// API TYPES (Backend Format)
// ============================================================================

export interface BackendFlowNode {
  id: string;
  flowNodeType: string;
  mimeType?: string;
  config?: Record<string, unknown>;
  flowReplies?: unknown;
  flowNodePosition: {
    posX: string;
    posY: string;
  };
}

export interface BackendFlowEdge {
  id?: string;
  sourceNodeId: string;
  targetNodeId: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface BackendFlow {
  id: string | number;
  flow_name: string;
  status: string;
  flow_json?: {
    id?: number;
    name?: string;
    flowNodes: BackendFlowNode[];
    flowEdges: BackendFlowEdge[];
    transform?: {
      posX: string;
      posY: string;
      zoom: string;
    };
  };
  triggerConfig?: {
    keywords: string[];
    regex?: string;
    caseSensitive?: boolean;
  };
  triggers_list?: Array<{
    keyword: string;
    match_type: "exact" | "contains" | "regex";
  }>;
  created_at?: string;
  updated_at?: string;
}

// ============================================================================
// PAYLOAD TYPES
// ============================================================================

export interface CreateFlowPayload {
  flow_name: string;
  flow_json: {
    id?: number;
    name: string;
    flowNodes: BackendFlowNode[];
    flowEdges: BackendFlowEdge[];
    transform?: {
      posX: string;
      posY: string;
      zoom: string;
    };
  };
  status: string;
  triggerConfig: {
    keywords: string[];
    regex?: string;
    caseSensitive?: boolean;
  };
}

export interface UpdateFlowPayload extends Partial<CreateFlowPayload> {
  flowId: string;
}

// ============================================================================
// STORE TYPES
// ============================================================================

export type FlowFilter = "all" | "active" | "inactive";

export interface FlowListState {
  searchTerm: string;
  activeFilter: FlowFilter;
  selectedFlows: string[];
  isCreateModalOpen: boolean;
  isDeleteModalOpen: boolean;
  deletingFlow: Flow | null;
}

export interface FlowEditorState {
  flowId: string | null;
  flowName: string;
  flowDescription: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  triggerConfig: TriggerConfig;
  selectedNodeId: string | null;
  hasUnsavedChanges: boolean;
  isSettingsModalOpen: boolean;
}
