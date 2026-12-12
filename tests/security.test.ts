import { test } from "node:test";
import assert from "node:assert/strict";
import { canSignIn, isAllowedEmail } from "../src/lib/authorization";
import { parseProjectSkillIds, projectSchema } from "../src/lib/project-validation";

test("allowlist denies missing, unrelated and revoked accounts", () => {
  assert.equal(isAllowedEmail("owner@example.com", undefined), false);
  assert.equal(isAllowedEmail("owner@example.com", "other@example.com"), false);
  assert.equal(isAllowedEmail("owner@example.com", " OWNER@example.com,other@example.com "), true);
  assert.equal(isAllowedEmail("owner@example.com", "other@example.com"), false);
});

test("Google sign-in requires a verified allowlisted email", () => {
  assert.equal(canSignIn("owner@example.com", true, "owner@example.com"), true);
  assert.equal(canSignIn("owner@example.com", false, "owner@example.com"), false);
  assert.equal(canSignIn("owner@example.com", "true", "owner@example.com"), false);
  assert.equal(canSignIn("attacker@example.com", true, "owner@example.com"), false);
});

test("project validation rejects invalid slugs, unpublished status values, unsafe URLs, and reversed dates", () => {
  const valid = { title: "Real project", slug: "real-project", summary: "Summary", status: "draft" };
  assert.equal(projectSchema.safeParse(valid).success, true);
  assert.equal(
    projectSchema.safeParse({
      ...valid,
      role: "Lead Engineer",
      thumbnailUrl: "/cover.png",
      demoUrl: "https://example.com",
      githubUrl: "https://github.com/example/repo",
      startDate: "2025-01-01",
      endDate: "2025-06-01",
    }).success,
    true,
  );
  assert.equal(projectSchema.safeParse({ ...valid, slug: "../bad" }).success, false);
  assert.equal(projectSchema.safeParse({ ...valid, status: "public" }).success, false);
  assert.equal(projectSchema.safeParse({ ...valid, title: " " }).success, false);
  assert.equal(
    projectSchema.safeParse({ ...valid, thumbnailUrl: "javascript:alert(1)" }).success,
    false,
  );
  assert.equal(
    projectSchema.safeParse({ ...valid, demoUrl: "ftp://example.com" }).success,
    false,
  );
  assert.equal(
    projectSchema.safeParse({ ...valid, startDate: "2025-06-01", endDate: "2025-01-01" }).success,
    false,
  );
});

test("project skill IDs parser filters non-UUID values and deduplicates", () => {
  const id = "11111111-1111-4111-8111-111111111111";
  const form = new FormData();
  form.append("skillIds", id);
  form.append("skillIds", id);
  form.append("skillIds", "invalid-id");
  assert.deepEqual(parseProjectSkillIds(form), [id]);
});

test("project description is optional and validated", () => {
  const valid = { title:"Dự án",slug:"du-an",summary:"Tóm tắt",status:"draft" };
  const absent = projectSchema.parse(valid);
  assert.equal(absent.description,undefined);
  assert.equal(projectSchema.parse({...valid,description:" Chi tiết "}).description,"Chi tiết");
  assert.equal(projectSchema.safeParse({...valid,description:"x".repeat(10001)}).success,false);
});
