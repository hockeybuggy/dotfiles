import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const LOCAL_PROVIDERS = new Set(["lmstudio", "ollama", "llama.cpp"]);
const SMALL_CONTEXT_THRESHOLD = 32768;

const LOCAL_SKILLS = new Set(["commit", "deslop", "test-driven-development"]);
const SMALL_LOCAL_SKILLS = new Set(["commit"]);

// Exact "provider/id" overrides take precedence over provider/window defaults.
const MODEL_SKILLS: Record<string, ReadonlySet<string>> = {};

const LOCAL_EXCLUDED_TOOLS = new Set(["codemode"]);

function allowedSkillsFor(model: { provider: string; id: string; contextWindow?: number }): ReadonlySet<string> | undefined {
	const exact = MODEL_SKILLS[`${model.provider}/${model.id}`];
	if (exact) return exact;
	if (!LOCAL_PROVIDERS.has(model.provider)) return undefined;
	if (model.contextWindow !== undefined && model.contextWindow <= SMALL_CONTEXT_THRESHOLD) {
		return SMALL_LOCAL_SKILLS;
	}
	return LOCAL_SKILLS;
}

export default function localModelContextExtension(pi: ExtensionAPI) {
	pi.on("before_agent_start", (event, ctx) => {
		const model = ctx.model;
		if (!model) return;

		const allowedSkills = allowedSkillsFor(model);
		if (!allowedSkills) return;

		event.systemPromptOptions.skills = event.systemPromptOptions.skills.filter((skill) =>
			allowedSkills.has(skill.name),
		);

		if (LOCAL_PROVIDERS.has(model.provider)) {
			event.systemPromptOptions.selectedTools = event.systemPromptOptions.selectedTools.filter(
				(tool) => !LOCAL_EXCLUDED_TOOLS.has(tool),
			);
		}
	});
}
