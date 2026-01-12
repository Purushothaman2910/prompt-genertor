import type { PromptInputProps } from "../types/prompt";

/**
 * A reusable textarea input component for prompt fields.
 * Displays a label, character count, and validation error state.
 */
function PromptInput({
  id,
  label,
  value,
  placeholder,
  required,
  rows,
  showError,
  onChange,
}: PromptInputProps): JSX.Element {
  const characterCount = value.length;
  const hasError = showError && required && !value.trim();

  const handleChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    onChange(event.target.value);
  };

  return (
    <div className={`prompt-input ${hasError ? "prompt-input--error" : ""}`}>
      <label htmlFor={id} className="prompt-input__label">
        {label}
        {required && (
          <span className="prompt-input__required" aria-label="required">
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        name={id}
        className="prompt-input__textarea"
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={handleChange}
        aria-required={required}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
      />
      <div className="prompt-input__footer">
        {hasError && (
          <span
            id={`${id}-error`}
            className="prompt-input__error-message"
            role="alert"
          >
            This field is required
          </span>
        )}
        <span
          className="prompt-input__char-count"
          aria-label={`${characterCount} characters`}
        >
          {characterCount} characters
        </span>
      </div>
    </div>
  );
}

export default PromptInput;
