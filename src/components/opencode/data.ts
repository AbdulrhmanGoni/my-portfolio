export type ModelOption = {
  id: string;
  name: string;
  provider: string;
  free?: boolean;
  latest?: boolean;
};

export type SelectOption = { id: string; label: string };

export const AGENT_MODES: SelectOption[] = [
  { id: "plan", label: "Plan" },
  { id: "build", label: "Build" },
];

export const EFFORTS: SelectOption[] = [
  { id: "default", label: "Default" },
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
  { id: "max", label: "Max" },
];

/** Demo model catalog, grouped the way the real picker groups providers. */
export const MODELS: ModelOption[] = [
  {
    id: "deepSeek-v4-1-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "OpenCode",
  },
  { id: "glm-5-3-flash", name: "GLM-5.3 Flash", provider: "OpenCode" },
  { id: "qwen3.8-flash", name: "Qwen3.8 Flash", provider: "OpenCode" },
  { id: "kimi-k3-1-pro", name: "Kimi K3.1 Pro", provider: "OpenCode" },

  { id: "gemini-4-neon", name: "Gemini 4 Neon", provider: "Google" },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", provider: "Google" },
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", provider: "Google" },

  { id: "gpt-6-atsra", name: "GPT-6 Astra", provider: "OpenAI" },
  { id: "gpt-6-2-sol", name: "GPT-6.2 Sol", provider: "OpenAI" },
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI" },

  { id: "claude-fable-5-2", name: "Claude fable 5.2", provider: "Anthropic" },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", provider: "Anthropic" },
];

export const DEFAULT_MODEL_ID = "deepSeek-v4-1-flash";

export type ProjectOption = {
  id: string;
  name: string;
  directory: string;
  color: string;
};

export const PROJECTS: ProjectOption[] = [
  {
    id: "denokv-gui-client",
    name: "denokv-gui-client",
    directory: "~/Projects/Denokv-GUI-Client",
    color: "#a48932",
  },
  {
    id: "million-dollar-startup",
    name: "million-dollar-startup",
    directory: "~/Projects/Million-Dollar-Startup",
    color: "#3f8f6b",
  },
];
