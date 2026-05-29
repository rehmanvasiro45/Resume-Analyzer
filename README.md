# Resume Analyzer

An AI-powered resume analysis tool built with the [Claude Agent SDK](https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk). Analyzes resumes and provides structured professional feedback on structure, experience, skills, impact, and writing quality.

## Features

- Overall score and per-section scoring
- Identifies strengths, critical issues, and quick wins
- Rewrites weak bullet points with concrete examples
- Works as a CLI script or as a Claude Code slash command (`/analyze-resume`)

## Prerequisites

- Node.js 18+
- Claude Code CLI installed and authenticated

## Setup

```bash
npm install
```

## Usage

### CLI

```bash
node index.mjs resumes/sample-resume.md
node index.mjs resumes/java-resume.md
```

Pass any `.md`, `.txt`, or plain-text resume file as the argument. Defaults to `resumes/sample-resume.md` if no argument is given.

### Claude Code slash command

Inside a Claude Code session in this project:

```
/analyze-resume resumes/your-resume.md
```

## Project Structure

```
resume-analyzer/
├── index.mjs                        # CLI entry point (Claude Agent SDK)
├── resumes/
│   ├── sample-resume.md             # Example weak resume
│   └── java-resume.md               # Example strong resume
└── .claude/
    ├── commands/analyze-resume.md   # Slash command definition
    └── skills/resume-analysis.md    # Analysis prompt & output format
```

## Adding Your Resume

Drop your resume as a `.md` or `.txt` file in the `resumes/` folder and run:

```bash
node index.mjs resumes/your-resume.md
```
