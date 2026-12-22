import { MapTokenService } from "./map-token.service";

describe("MapTokenService", () => {
  const logger: any = { debug: () => {} };

  const create = (mapToken: string): MapTokenService =>
    new MapTokenService({ fetch: () => Promise.resolve({ mapToken }) } as any, logger);

  it("should use the personal token when defined", async () => {
    expect(await create(" pk.personal ").get()).toEqual("pk.personal");
  });

  it("should use a bundled token when no personal token is defined", async () => {
    expect(await create(null).get()).toMatch(/^pk\./);
  });
});
