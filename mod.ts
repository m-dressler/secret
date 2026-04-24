const MODES = ["base64", "base64url"] as const;
export type Mode = (typeof MODES)[number];

/**
 * Creates a cryptographically secure secret
 *
 * @example
 * ```ts
 * import createSecret from "@md/secret";
 * 
 * const secret = createSecret();
 * const secret2 = createSecret(64, "base64");
 * ```
 */
export default function createSecret(length = 32, mode: Mode = "base64url"): string {
  const rand = crypto.getRandomValues(new Uint8Array(length));
  const base64 = btoa(String.fromCharCode(...rand));
  if (mode === "base64") return base64;

  if (mode === "base64url")
    return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  else
    throw new TypeError(
      `Invalid mode "${mode}". Use one of ${MODES.join("/")}`,
    );
}

if (import.meta.main) {
  const flags: Record<string, string> = {};

  let flag: string | null = null;
  for (const arg of Deno.args) {
    if (arg.startsWith("--")) flag = arg.substring(2);
    else if (flag) {
      flags[flag] = arg;
      flag = null;
    }
  }

  console.log(
    createSecret(
      flags.length ? Number(flags.length) : undefined,
      flags.mode as Mode | undefined,
    ),
  );
}
