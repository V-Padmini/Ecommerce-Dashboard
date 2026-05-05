export const logger = {
  error: (msg: string, meta?: unknown) => {
    console.error("[ERROR]:", msg, meta ?? "");
  },
  warn: (msg: string, meta?: unknown) => {
    console.warn("[WARN]:", msg, meta ?? "");
  },
  info: (msg: string, meta?: unknown) => {
    console.log("[INFO]:", msg, meta ?? "");
  }
};