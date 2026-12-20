"use strict";
const fields = [
    { id: "goal", label: "Goal / request", question: "What needs to happen and why?" },
    { id: "deliverable", label: "Deliverable", question: "What should be produced?" },
    { id: "owner", label: "Owner", question: "Who will do the work?" },
    { id: "deadline", label: "Deadline", question: "When is it needed?" },
    { id: "criteria", label: "Success criteria", question: "How will you know it's done?" }
];
const byId = id => document.getElementById(id);
const form = byId("request-form"), result = byId("result"), status = byId("status");
let reviewed = false;
function setStatus(text, kind = "") { status.textContent = text; status.className = "status" + (kind ? " " + kind : ""); }
function node(tag, text, className = "") { const el = document.createElement(tag); el.textContent = text; if (className) el.className = className; return el; }
function check() {
    const data = Object.fromEntries(fields.map(f => [f.id, byId(f.id).value.trim()]));
    const missing = fields.filter(f => !data[f.id]);
    fields.forEach(f => { if (data[f.id]) byId(f.id).removeAttribute("aria-invalid"); else byId(f.id).setAttribute("aria-invalid", "true"); });
    const panel = node("div", "", "result-body"); result.replaceChildren(panel); reviewed = true;
    if (missing.length) {
        setStatus(`${missing.length} DETAIL${missing.length === 1 ? "" : "S"} NEEDED`, "missing");
        panel.append(node("h3", "A few details are missing"), node("p", "Choose a question to fill in the answer, then check again."));
        missing.forEach(f => { const b = node("button", f.question, "followup"); b.type = "button"; b.addEventListener("click", () => byId(f.id).focus()); panel.append(b); });
        return;
    }
    setStatus("READY FOR REVIEW", "ready");
    panel.append(node("h3", "Execution-ready brief"), node("p", "All required fields are present. Verify the details and feasibility before starting."));
    const brief = fields.map(f => `${f.label}\n${data[f.id]}`).join("\n\n") + "\n\nConstraints\n" + (byId("constraints").value.trim() || "Not specified");
    panel.append(node("pre", brief, "brief"));
    const copy = node("button", "Copy brief", "quiet"); copy.type = "button";
    copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(brief); copy.textContent = "Copied"; } catch { copy.textContent = "Select the brief to copy"; } });
    panel.append(copy);
}
form.addEventListener("submit", e => { e.preventDefault(); check(); });
form.addEventListener("input", e => { if (e.target.value.trim()) e.target.removeAttribute("aria-invalid"); if (reviewed) { reviewed = false; setStatus("CHANGED · RECHECK"); result.replaceChildren(node("div", "The request changed. Check readiness again to update the review.", "result-body")); } });
form.addEventListener("reset", () => { reviewed = false; fields.forEach(f => byId(f.id).removeAttribute("aria-invalid")); setStatus("AWAITING REQUEST"); result.replaceChildren(node("div", "Check the request to see missing details or a brief.", "result-body")); });
byId("example").addEventListener("click", () => { form.reset(); byId("goal").value = "Understand where new customers struggle during onboarding."; byId("deliverable").value = "A customer survey and summary of findings"; byId("constraints").value = "Use the existing survey tool"; check(); });