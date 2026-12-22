const sensitivePattern =
  /\d(?:[\s().+-]*\d){6}|@|\b(?:bc gov|bc public service|citz|government of british columbia|api[_ -]?key|password|secret|token)\b/i;

// TODO: Re-enable citz-imb-ai once specific public contributions are documented.
const excludedRepoNames = new Set([
  "jshaam7",
  "shaam-portfolio",
  "consumption-wellbeing",
  "citz-imb-ai",
]);

export function safeExcerptText(text: string): boolean {
  return !sensitivePattern.test(text);
}

export function isExcludedRepo(name: string): boolean {
  return excludedRepoNames.has(name.toLowerCase());
}

export function shouldSkipReadmeFetch(slug: string, isFork: boolean): boolean {
  return isFork || /^jshaam7$|citz|bcgov/i.test(slug);
}
