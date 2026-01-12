import type {
  PromptData,
  PromptFieldConfig,
  ValidationResult,
} from "../types/prompt";

/**
 * Builds a formatted prompt string from the provided prompt data
 * using the R-C-T-C-O framework structure.
 *
 * @param data - The prompt data containing all framework fields
 * @returns A formatted prompt string ready for use with AI tools
 */
export function buildPrompt(data: PromptData): string {
  const sections: string[] = [];

  if (data.role.trim()) {
    sections.push(`ROLE\nYou are a ${data.role.trim()}.`);
  }

  if (data.context.trim()) {
    sections.push(`CONTEXT\n${data.context.trim()}`);
  }

  if (data.task.trim()) {
    sections.push(`TASK\n${data.task.trim()}`);
  }

  if (data.constraints.trim()) {
    sections.push(`CONSTRAINTS\n${data.constraints.trim()}`);
  }

  if (data.output.trim()) {
    sections.push(`OUTPUT FORMAT\n${data.output.trim()}`);
  }

  return sections.join("\n\n");
}

/**
 * Creates an empty prompt data object with all fields initialized to empty strings
 *
 * @returns An empty PromptData object
 */
export function createEmptyPromptData(): PromptData {
  return {
    role: "",
    context: "",
    task: "",
    constraints: "",
    output: "",
  };
}

/**
 * Creates example prompt data for demonstration purposes
 *
 * @returns A PromptData object with example values
 */
export function createExamplePromptData(): PromptData {
  return {
    role: "senior React developer with expertise in TypeScript and modern frontend architecture",
    context:
      "Building a dashboard application using React 18, TypeScript, and Vite. The project follows a component-based architecture with strict type safety. The team uses functional components with hooks for state management.",
    task: "Create a reusable data table component that supports sorting, pagination, and row selection. The component should be generic and work with any data type.",
    constraints:
      "- Use only React hooks (useState, useCallback, useMemo)\n- No external UI libraries allowed\n- Must be fully typed with TypeScript generics\n- Support keyboard navigation for accessibility\n- Handle empty states gracefully",
    output:
      "Provide the complete TypeScript component code with:\n1. Generic type definitions\n2. Props interface with JSDoc comments\n3. Implementation with all features\n4. Usage example with sample data",
  };
}

/**
 * Configuration for all prompt input fields
 */
export const PROMPT_FIELD_CONFIGS: readonly PromptFieldConfig[] = [
  {
    id: "role",
    label: "Role",
    placeholder: "e.g., senior software architect with 10 years of experience",
    required: true,
    rows: 2,
  },
  {
    id: "context",
    label: "Context",
    placeholder:
      "e.g., Working on a microservices architecture for an e-commerce platform...",
    required: true,
    rows: 4,
  },
  {
    id: "task",
    label: "Task",
    placeholder:
      "e.g., Design a scalable authentication service that handles...",
    required: true,
    rows: 4,
  },
  {
    id: "constraints",
    label: "Constraints",
    placeholder:
      "e.g., Must use OAuth 2.0, support rate limiting, handle 10k requests/second...",
    required: false,
    rows: 4,
  },
  {
    id: "output",
    label: "Output Format",
    placeholder:
      "e.g., Provide a detailed technical specification with diagrams...",
    required: false,
    rows: 3,
  },
] as const;

/**
 * Validates the prompt data and returns validation results
 *
 * @param data - The prompt data to validate
 * @returns Validation result with validity status and error fields
 */
export function validatePromptData(data: PromptData): ValidationResult {
  const errorFields: Array<keyof PromptData> = [];

  for (const config of PROMPT_FIELD_CONFIGS) {
    if (config.required && !data[config.id].trim()) {
      errorFields.push(config.id);
    }
  }

  return {
    isValid: errorFields.length === 0,
    errorFields,
  };
}

/**
 * Checks if the prompt data has any content
 *
 * @param data - The prompt data to check
 * @returns True if at least one field has content
 */
export function hasPromptContent(data: PromptData): boolean {
  return Object.values(data).some((value) => value.trim().length > 0);
}

/**
 * Copies text to the clipboard using the Clipboard API
 *
 * @param text - The text to copy
 * @returns A promise that resolves when the text is copied
 */
export async function copyToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}
