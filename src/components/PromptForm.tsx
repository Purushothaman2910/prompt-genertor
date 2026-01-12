import type { PromptFormProps } from "../types/prompt";
import {
  PROMPT_FIELD_CONFIGS,
  validatePromptData,
} from "../utils/promptBuilder";
import PromptInput from "./PromptInput";

/**
 * Main form component containing all R-C-T-C-O input fields.
 * Handles field rendering, validation display, and form actions.
 */
function PromptForm({
  promptData,
  showValidation,
  onFieldChange,
  onClear,
  onLoadExample,
}: PromptFormProps): JSX.Element {
  const validation = validatePromptData(promptData);

  return (
    <form className="prompt-form" onSubmit={(e) => e.preventDefault()}>
      <div className="prompt-form__header">
        <h2 className="prompt-form__title">R-C-T-C-O Framework</h2>
        <p className="prompt-form__description">
          Fill in the fields below to generate a structured AI prompt. Fields
          marked with <span className="prompt-form__required-indicator">*</span>{" "}
          are required.
        </p>
      </div>

      <div className="prompt-form__fields">
        {PROMPT_FIELD_CONFIGS.map((config) => (
          <PromptInput
            key={config.id}
            id={config.id}
            label={config.label}
            value={promptData[config.id]}
            placeholder={config.placeholder}
            required={config.required}
            rows={config.rows}
            showError={
              showValidation && validation.errorFields.includes(config.id)
            }
            onChange={(value) => onFieldChange(config.id, value)}
          />
        ))}
      </div>

      <div className="prompt-form__actions">
        <button
          type="button"
          className="prompt-form__button prompt-form__button--secondary"
          onClick={onLoadExample}
          aria-label="Load example prompt data"
        >
          Load Example
        </button>
        <button
          type="button"
          className="prompt-form__button prompt-form__button--secondary"
          onClick={onClear}
          aria-label="Clear all fields"
        >
          Clear All
        </button>
      </div>
    </form>
  );
}

export default PromptForm;
