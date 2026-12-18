import { RuleTester } from "vite-plus/lint/plugins-dev";
import { describe, it } from "vite-plus/test";

import { noVoidDependencyRule } from "../no-void-dependency.ts";

RuleTester.describe = describe;
RuleTester.it = it;

const ruleTester = new RuleTester({
	languageOptions: { parserOptions: { lang: "ts" } },
});

ruleTester.run("no-void-dependency", noVoidDependencyRule, {
	valid: [
		{
			name: "the dependency is an argument of the read",
			code: `function useLabels(locale: Locale) {
  const epoch = useRegistryEpoch();
  return useMemo(() => getRegistryTranslations(locale, epoch), [locale, epoch]);
}`,
		},
		{
			name: "a promise deliberately left unawaited",
			code: `function usePrefetch(locale: Locale) {
  useEffect(() => {
    void loadLocale(locale);
    void media.play().catch(noop);
  }, [locale]);
}`,
		},
	],
	invalid: [
		{
			name: "a discarded identifier inside a memo",
			code: `function useLabels(locale: Locale) {
  const epoch = useRegistryEpoch();
  return useMemo(() => {
    void epoch;
    return getI18nTranslations(locale);
  }, [locale, epoch]);
}`,
			errors: [{ messageId: "voidDependency", data: { name: "epoch" } }],
		},
		{
			name: "a discarded member read",
			code: `function useLabels(props: Props) {
  return useMemo(() => {
    void props.version;
    return read();
  }, [props.version]);
}`,
			errors: [{ messageId: "voidDependency", data: { name: "props.version" } }],
		},
	],
});
