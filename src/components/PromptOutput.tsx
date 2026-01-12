import { useState, useCallback } from "react";
import type { PromptOutputProps } from "../types/prompt";
import { copyToClipboard } from "../utils/promptBuilder";

/**
 * Component that displays the generated prompt and provides copy functionality.
 * Shows visual feedback when the prompt is copied to clipboard.
 */
function PromptOutput({
  generatedPrompt,
  canCopy,
}: PromptOutputProps): JSX.Element {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );

  const handleCopy = useCallback(async (): Promise<void> => {
    if (!canCopy) return;

    try {
      await copyToClipboard(generatedPrompt);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  }, [generatedPrompt, canCopy]);

  const getButtonText = (): string => {
    switch (copyStatus) {
      case "copied":
        return "✓ Copied!";
      case "error":
        return "✗ Failed to copy";
      default:
        return "Copy to Clipboard";
    }
  };

  const getButtonClassName = (): string => {
    const baseClass = "prompt-output__copy-button";
    if (copyStatus === "copied") return `${baseClass} ${baseClass}--success`;
    if (copyStatus === "error") return `${baseClass} ${baseClass}--error`;
    return baseClass;
  };

  return (
    <section className="prompt-output" aria-labelledby="output-heading">
      <div className="prompt-output__header">
        <h2 id="output-heading" className="prompt-output__title">
          Generated Prompt
        </h2>
        <button
          type="button"
          className={getButtonClassName()}
          onClick={handleCopy}
          disabled={!canCopy}
          aria-label={
            canCopy ? "Copy generated prompt to clipboard" : "No prompt to copy"
          }
        >
          {getButtonText()}
        </button>
      </div>

      <div className="prompt-output__content">
        {canCopy ? (
          <pre className="prompt-output__text" aria-live="polite">
            {generatedPrompt}
          </pre>
        ) : (
          <p className="prompt-output__placeholder">
            Fill in the form fields above to generate your structured AI prompt.
            The generated prompt will appear here.
          </p>
        )}
      </div>

      {canCopy && (
        <div className="prompt-output__stats">
          <span className="prompt-output__stat">
            {generatedPrompt.length} characters
          </span>
          <span className="prompt-output__stat">
            {generatedPrompt.split(/\s+/).filter(Boolean).length} words
          </span>
        </div>
      )}
    </section>
  );
}

export default PromptOutput;
