export type ConsentChoice = {
  id: string; title: string; version: string;
  required?: boolean; url?: string; description?: string;
};
export type ConsentSelection = Readonly<Record<string, boolean>>;
/** UI validation only; the authenticated backend records version and timestamp. */
export function missingRequiredConsents(choices: readonly ConsentChoice[],
  selection: ConsentSelection): string[] {
  return choices.filter((item) => item.required && !selection[item.id]).map((item) => item.id);
}
export function consentSummary(choices: readonly ConsentChoice[], selection: ConsentSelection) {
  return choices.map((item) => ({
    id: item.id, version: item.version, accepted: !!selection[item.id], required: !!item.required,
  }));
}
