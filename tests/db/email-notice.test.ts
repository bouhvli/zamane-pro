import { afterEach, describe, expect, it, vi } from "vitest";
import { Client, PASSWORD, person, resetTokenFor, uniqueEmail } from "../api/helpers.ts";

afterEach(() => vi.restoreAllMocks());

describe("asking to change the email", () => {
  it("warns the current address, whether or not the new one is free", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const sara = await person("Sara");
    const taken = await person("Nora");
    const notices = () => log.mock.calls.filter((a) => String(a[0]).includes(`→ ${sara.email}`)).length;

    await sara.c.request("/api/me/email", { body: { newEmail: uniqueEmail("new"), password: PASSWORD } });
    await vi.waitFor(() => expect(notices()).toBe(1));
    await sara.c.request("/api/me/email", { body: { newEmail: taken.email, password: PASSWORD } });
    await vi.waitFor(() => expect(notices()).toBe(2));
  });

  it("sends nothing when the password is wrong", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const sara = await person("Sara");
    await sara.c.request("/api/me/email", { body: { newEmail: uniqueEmail("new"), password: "nope-nope-nope" } });
    await new Promise((r) => setTimeout(r, 100));
    expect(log.mock.calls.filter((a) => String(a[0]).includes("→"))).toEqual([]);
  });

  it("stops working once the password is reset, as the warning promises", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const sara = await person("Sara");
    const newEmail = uniqueEmail("intruder");
    await sara.c.request("/api/me/email", { body: { newEmail, password: PASSWORD } });
    const link = await vi.waitFor(() => {
      const line = log.mock.calls.map((a) => String(a[0])).find((l) => l.includes(`→ ${newEmail}`));
      return new URL(/link: (\S+)/.exec(line ?? "")![1]!);
    });
    await new Promise((r) => setTimeout(r, 1100)); // the link's own time is in whole seconds

    await new Client().request("/api/auth/request-password-reset", { body: { email: sara.email } });
    const token = await resetTokenFor(sara.email);
    const newPassword = "fig-tree-2027-long";
    const reset = await new Client().request("/api/auth/reset-password", { body: { token, newPassword } });
    expect(reset.status).toBe(200);

    const opened = await new Client().request(link.pathname + link.search);
    expect(opened.headers.get("location")).toContain("error=INVALID_TOKEN");
    expect((await new Client().signIn(sara.email, newPassword)).status).toBe(200);
  });
});
