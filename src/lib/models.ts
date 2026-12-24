export const CLAUDE_MODEL = process.env.MODEL_CLAUDE?.trim() || "claude-opus-5-6";

// Claude 5.6 always thinks, so the reply can open with thinking blocks: read text blocks by type.
export function replyText(content: ReadonlyArray<{ type: string; text?: string }>): string | null {
  const parts = content.flatMap((b) => (b.type === "text" && typeof b.text === "string" ? [b.text] : []));
  return parts.length > 0 ? parts.join("") : null;
}
