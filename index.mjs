import { query } from "@anthropic-ai/claude-agent-sdk";
import fs from "fs";

const skill = fs.readFileSync(".claude/skills/resume-analysis.md", "utf8");
const fileToAnalyze = process.argv[2] || "resumes/sample-resume.md";
const resume = fs.readFileSync(fileToAnalyze, "utf8");

const prompt = `
${skill}

---

Now analyze this resume:

${resume}
`;

console.log(`📄 Analyzing ${fileToAnalyze}...\n`);

for await (const message of query({
  prompt,
  options: {
    allowedTools: ["Read"],
  },
})) {
  if (message.type === "result") {
    console.log(message.result);
  }
}