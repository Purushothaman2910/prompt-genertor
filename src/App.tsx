import { useState, useCallback, useMemo } from "react";
import type { PromptData } from "./types/prompt";
import {
  buildPrompt,
  createEmptyPromptData,
  createExamplePromptData,
  validatePromptData,
} from "./utils/promptBuilder";
import PromptForm from "./components/PromptForm";
import PromptOutput from "./components/PromptOutput";
import "./App.css";

/**
 * Root application component for the R-C-T-C-O Prompt Generator.
 * Manages the main state and coordinates between form and output components.
 */
function App(): JSX.Element {
  const [promptData, setPromptData] = useState<PromptData>(
    createEmptyPromptData
  );
  const [showValidation, setShowValidation] = useState<boolean>(false);

  const handleFieldChange = useCallback(
    (field: keyof PromptData, value: string): void => {
      setPromptData((prev) => ({
        ...prev,
        [field]: value,
      }));
      if (showValidation) {
        setShowValidation(false);
      }
    },
    [showValidation]
  );

  const handleClear = useCallback((): void => {
    setPromptData(createEmptyPromptData());
    setShowValidation(false);
  }, []);

  const handleLoadExample = useCallback((): void => {
    setPromptData(createExamplePromptData());
    setShowValidation(false);
  }, []);

  const generatedPrompt = useMemo((): string => {
    return buildPrompt(promptData);
  }, [promptData]);

  const validation = useMemo(() => {
    return validatePromptData(promptData);
  }, [promptData]);

  const canCopy = generatedPrompt.trim().length > 0;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">R-C-T-C-O Prompt Generator</h1>
        <p className="app__subtitle">
          Create structured AI prompts using the
          Role-Context-Task-Constraints-Output framework
        </p>
      </header>

      <main className="app__main">
        <div className="app__container">
          <section className="app__form-section" aria-label="Prompt input form">
            <PromptForm
              promptData={promptData}
              showValidation={showValidation}
              onFieldChange={handleFieldChange}
              onClear={handleClear}
              onLoadExample={handleLoadExample}
            />
            {!validation.isValid && showValidation && (
              <div className="app__validation-message" role="alert">
                Please fill in all required fields before generating the prompt.
              </div>
            )}
          </section>

          <section
            className="app__output-section"
            aria-label="Generated prompt output"
          >
            <PromptOutput generatedPrompt={generatedPrompt} canCopy={canCopy} />
          </section>
        </div>
      </main>

      <footer className="app__footer">
        <p className="app__footer-text">
          R-C-T-C-O Framework: A structured approach to creating effective AI
          prompts
        </p>
      </footer>
    </div>
  );
}

export default App;
