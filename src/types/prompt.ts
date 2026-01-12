/**
 * Represents the data structure for the R-C-T-C-O prompt framework
 */
export interface PromptData {
  /** Define AI's expertise (e.g., "senior software architect") */
  role: string;
  /** Provide technical background and environment */
  context: string;
  /** Specify the exact action or deliverable */
  task: string;
  /** Set rules, limitations, or requirements */
  constraints: string;
  /** Define the expected response format */
  output: string;
}

/**
 * Field configuration for the prompt input component
 */
export interface PromptFieldConfig {
  /** Unique identifier for the field */
  id: keyof PromptData;
  /** Display label for the field */
  label: string;
  /** Placeholder text shown when field is empty */
  placeholder: string;
  /** Whether the field is required */
  required: boolean;
  /** Minimum number of rows for the textarea */
  rows: number;
}

/**
 * Props for the PromptInput component
 */
export interface PromptInputProps {
  /** Unique identifier for the input */
  id: string;
  /** Display label for the input */
  label: string;
  /** Current value of the input */
  value: string;
  /** Placeholder text */
  placeholder: string;
  /** Whether the field is required */
  required: boolean;
  /** Number of rows for the textarea */
  rows: number;
  /** Whether to show validation error */
  showError: boolean;
  /** Callback when value changes */
  onChange: (value: string) => void;
}

/**
 * Props for the PromptForm component
 */
export interface PromptFormProps {
  /** Current prompt data */
  promptData: PromptData;
  /** Whether validation errors should be shown */
  showValidation: boolean;
  /** Callback when a field value changes */
  onFieldChange: (field: keyof PromptData, value: string) => void;
  /** Callback to clear all fields */
  onClear: () => void;
  /** Callback to load example data */
  onLoadExample: () => void;
}

/**
 * Props for the PromptOutput component
 */
export interface PromptOutputProps {
  /** The generated prompt text */
  generatedPrompt: string;
  /** Whether the prompt can be copied (has content) */
  canCopy: boolean;
}

/**
 * Validation result for the prompt form
 */
export interface ValidationResult {
  /** Whether all required fields are filled */
  isValid: boolean;
  /** List of field IDs that have errors */
  errorFields: Array<keyof PromptData>;
}
