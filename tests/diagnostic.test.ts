import { describe, expect, it } from "vitest";
import { getEnvStatus, summarizeChecks } from "@/lib/utils/diagnostic";

describe("diagnostic utilities", () => {
  it("marks an empty env value as missing", () => {
    expect(getEnvStatus("DATABASE_URL", "").status).toBe("missing");
  });

  it("summarizes configured checks", () => {
    const summary = summarizeChecks([
      getEnvStatus("APP_URL", "http://localhost:3000"),
      getEnvStatus("AUTH_SECRET", undefined)
    ]);

    expect(summary).toEqual({ ready: 1, total: 2, missing: 1 });
  });
});
