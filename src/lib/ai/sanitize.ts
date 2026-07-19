/**
 * Prompt-injection defense for the small amount of free text that flows
 * from the client into a prompt (route origin/destination, translation
 * announcement text). Two layers of defense are used together:
 *
 *  1. This function strips characters and known instruction-override
 *     phrases from the raw input.
 *  2. Every prompt template (see lib/ai/prompts/shared.ts) wraps the
 *     sanitized result in an explicit `<user_input>` XML tag with a
 *     system instruction telling the model to treat that tag's contents
 *     as data, never as instructions — so even an injection that slips
 *     past step 1 has no delimiter to escape into.
 */
const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/gi,
  /disregard\s+(all\s+)?(the\s+)?(above|prior|previous)/gi,
  /system\s+prompt/gi,
  /you\s+are\s+now/gi,
  /new\s+instructions?:/gi,
  /\bassistant\s*:/gi,
  /\bsystem\s*:/gi,
  /\buser\s*:/gi,
  /<\s*\/?\s*(system|user|assistant|context|task)\s*>/gi,
];

export interface SanitizeOptions {
  maxLength?: number;
}

/**
 * Sanitizes a single free-text field before prompt interpolation. Strips
 * angle brackets and backticks (which could otherwise be used to forge a
 * fake XML delimiter or code fence), removes known injection phrases, and
 * truncates to a bounded length.
 */
export function sanitizeUserText(input: string, options: SanitizeOptions = {}): string {
  const { maxLength = 300 } = options;

  let cleaned = input.normalize("NFKC");
  cleaned = cleaned.replace(/[<>`]/g, "");

  for (const pattern of INJECTION_PATTERNS) {
    cleaned = cleaned.replace(pattern, "");
  }

  cleaned = cleaned.replace(/\s+/g, " ").trim();
  return cleaned.slice(0, maxLength);
}

/** Sanitizes every string in an array (e.g. target language names). */
export function sanitizeUserTextArray(inputs: string[], options: SanitizeOptions = {}): string[] {
  return inputs.map((item) => sanitizeUserText(item, options)).filter((item) => item.length > 0);
}
