import { danger, fail, warn, message } from "danger"

// 1. Check for PR description
if (!danger.github.pr.body || danger.github.pr.body.trim().length < 10) {
  warn("⚠️ Please add a detailed description to your PR.")
}

// 2. PR size threshold
if (danger.github.pr.additions > 500) {
  fail(`❌ This PR is too large (${danger.github.pr.additions} additions). Please split it.`)
}

// 3. Require test file changes
const modified = danger.git.modified_files
if (!modified.some(f => f.includes("test") || f.includes("__tests__"))) {
  warn("🧪 No test files changed — consider adding or updating tests.")
}

// 4. Discourage `.env` modifications
const envChanges = modified.filter(f => f.includes(".env"))
if (envChanges.length > 0) {
  warn(`⚠️ Sensitive file modified: ${envChanges.join(", ")}`)
}

