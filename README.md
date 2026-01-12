# R-C-T-C-O Prompt Generator

A lightweight React + TypeScript application for generating structured AI prompts using the R-C-T-C-O framework (Role, Context, Task, Constraints, Output).

## 🎯 Overview

This tool helps you create well-structured prompts for AI assistants by following the R-C-T-C-O framework:

- **Role**: Define the AI's expertise and persona
- **Context**: Provide background information and environment details
- **Task**: Specify the exact action or deliverable you need
- **Constraints**: Set rules, limitations, or requirements
- **Output**: Define the expected response format

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository or copy the project files
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage Guide

### Basic Usage

1. **Fill in the Role field**: Describe the expertise you want the AI to have (e.g., "senior React developer with 10 years of experience")

2. **Add Context**: Provide relevant background information about your project or situation

3. **Define the Task**: Clearly state what you want the AI to accomplish

4. **Set Constraints** (optional): Add any rules or limitations the AI should follow

5. **Specify Output Format** (optional): Describe how you want the response structured

6. **Copy the Generated Prompt**: Click the "Copy to Clipboard" button to copy your structured prompt

### Example

**Input:**

- **Role**: senior React developer with expertise in TypeScript and modern frontend architecture
- **Context**: Building a dashboard application using React 18, TypeScript, and Vite. The project follows a component-based architecture with strict type safety.
- **Task**: Create a reusable data table component that supports sorting, pagination, and row selection.
- **Constraints**: Use only React hooks, no external UI libraries, must be fully typed with TypeScript generics
- **Output**: Complete TypeScript component code with type definitions, props interface, and usage example

**Generated Prompt:**

```
ROLE
You are a senior React developer with expertise in TypeScript and modern frontend architecture.

CONTEXT
Building a dashboard application using React 18, TypeScript, and Vite. The project follows a component-based architecture with strict type safety.

TASK
Create a reusable data table component that supports sorting, pagination, and row selection.

CONSTRAINTS
Use only React hooks, no external UI libraries, must be fully typed with TypeScript generics

OUTPUT FORMAT
Complete TypeScript component code with type definitions, props interface, and usage example
```

### Features

- ✅ Real-time prompt generation as you type
- ✅ Copy-to-clipboard with visual feedback
- ✅ Character count for each field
- ✅ Input validation for required fields
- ✅ Load example button for quick demonstration
- ✅ Clear all button to reset the form
- ✅ Responsive design for mobile and desktop
- ✅ Accessible with proper ARIA labels

## 🏗️ Project Structure

```
src/
├── types/
│   └── prompt.ts          # TypeScript interfaces and types
├── utils/
│   └── promptBuilder.ts   # Pure functions for prompt generation
├── components/
│   ├── PromptInput.tsx    # Reusable input component
│   ├── PromptForm.tsx     # Main form with all inputs
│   └── PromptOutput.tsx   # Display area with copy button
├── App.tsx                # Root component
├── App.css                # Component styles
├── main.tsx               # Entry point
└── index.css              # Global styles
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety with strict mode
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling (no external UI libraries)

## 📝 The R-C-T-C-O Framework

The R-C-T-C-O framework is a structured approach to creating effective AI prompts:

### Role

Define who the AI should be. This sets the expertise level and perspective for the response.

**Examples:**

- "senior software architect"
- "experienced technical writer"
- "data scientist specializing in machine learning"

### Context

Provide background information that helps the AI understand your situation.

**Include:**

- Project details
- Technology stack
- Team constraints
- Current state of work

### Task

Clearly state what you want accomplished. Be specific and actionable.

**Good tasks:**

- "Create a function that validates email addresses"
- "Review this code for security vulnerabilities"
- "Design a database schema for a blog platform"

### Constraints

Set boundaries and requirements for the response.

**Examples:**

- "Use only standard library functions"
- "Keep the solution under 100 lines"
- "Must be compatible with Python 3.8+"

### Output

Specify the format and structure of the expected response.

**Examples:**

- "Provide code with inline comments"
- "Include a step-by-step explanation"
- "Format as a markdown document with sections"

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.
