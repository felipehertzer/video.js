import { eslintCompatPlugin } from "vite-plus/lint/plugins";

import { noOrphanCoreMutationRule } from "./rules/no-orphan-core-mutation.ts";
import { noVoidDependencyRule } from "./rules/no-void-dependency.ts";

/** Oxlint rules that encode Video.js architecture contracts, as opposed to the generic anti-slop set. */
const videojsPlugin = eslintCompatPlugin({
	meta: { name: "videojs" },
	rules: {
		"no-orphan-core-mutation": noOrphanCoreMutationRule,
		"no-void-dependency": noVoidDependencyRule,
	},
});

export default videojsPlugin;
