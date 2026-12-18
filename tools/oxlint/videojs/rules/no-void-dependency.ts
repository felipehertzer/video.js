import { defineRule } from "vite-plus/lint/plugins";

import type { ESTree } from "vite-plus/lint/plugins";

/** `void value;` or `void object.value;`: a read whose result is thrown away. */
function discardedRead(node: ESTree.ExpressionStatement): ESTree.Expression | null {
	const { expression } = node;
	if (expression.type !== "UnaryExpression" || expression.operator !== "void") return null;

	const { argument } = expression;

	return argument.type === "Identifier" || argument.type === "MemberExpression" ? argument : null;
}

/**
 * Disallow `void value;` statements, which read a value only so that a memo depends on it.
 *
 * React Compiler keys a memo on the values its body passes on and drops a read whose result is thrown away, so the
 * compiled memo no longer depends on the value even though the dependency list names it. Calls such as
 * `void promise.then(...)` are left alone.
 */
export const noVoidDependencyRule = defineRule({
	meta: {
		type: "problem",
		docs: {
			description: "Disallow `void value;` statements that read a value only to make a memo depend on it.",
		},
		messages: {
			voidDependency:
				"React Compiler drops `void {{name}};` and with it the dependency on `{{name}}`. Pass `{{name}}` to the call that depends on it.",
		},
	},
	create(context) {
		return {
			ExpressionStatement(node) {
				const read = discardedRead(node);

				if (read) {
					context.report({ node, messageId: "voidDependency", data: { name: context.sourceCode.getText(read) } });
				}
			},
		};
	},
});
