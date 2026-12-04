import assert from "node:assert/strict";
import { test } from "node:test";
import localModelContextExtension from "../agents/extensions/local-model-context.ts";

function setup() {
	let handler;
	localModelContextExtension({
		on: (event, fn) => {
			if (event === "before_agent_start") handler = fn;
		},
	});
	return handler;
}

function makeEvent() {
	return {
		systemPromptOptions: {
			skills: [
				{ name: "commit" },
				{ name: "deslop" },
				{ name: "test-driven-development" },
				{ name: "herdr" },
				{ name: "github" },
			],
			selectedTools: ["read", "bash", "edit", "write", "codemode"],
		},
	};
}

test("leaves cloud models untouched", () => {
	const handler = setup();
	const event = makeEvent();
	handler(event, { model: { provider: "openai-codex", id: "gpt-6-luna", contextWindow: 200000 } });
	assert.equal(event.systemPromptOptions.skills.length, 5);
	assert.deepEqual(event.systemPromptOptions.selectedTools, ["read", "bash", "edit", "write", "codemode"]);
});

test("trims skills and codemode for local providers", () => {
	const handler = setup();
	const event = makeEvent();
	handler(event, { model: { provider: "lmstudio", id: "google/gemma-4-26b-a4b", contextWindow: 131072 } });
	assert.deepEqual(
		event.systemPromptOptions.skills.map((s) => s.name),
		["commit", "deslop", "test-driven-development"],
	);
	assert.deepEqual(event.systemPromptOptions.selectedTools, ["read", "bash", "edit", "write"]);
});

test("uses smaller skill set for small-context local models", () => {
	const handler = setup();
	const event = makeEvent();
	handler(event, { model: { provider: "lmstudio", id: "qwen4-35b-a3b@ud-q4_k_m", contextWindow: 32768 } });
	assert.deepEqual(
		event.systemPromptOptions.skills.map((s) => s.name),
		["commit"],
	);
	assert.deepEqual(event.systemPromptOptions.selectedTools, ["read", "bash", "edit", "write"]);
});
