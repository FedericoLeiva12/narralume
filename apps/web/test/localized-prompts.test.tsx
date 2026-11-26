// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { getLocale, setLocale } from "../src/i18n";
import { PromptTemplatesSection } from "../src/workspaces/settings/prompt-templates";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("edits Spanish prompts in the English UI without dropping other language keys", async () => {
  setLocale("en");
  const content = {
    "zh-CN": "中文",
    en: "English",
    es: "Una voz natural",
    fr: "Conserver",
  };
  const template = {
    id: "prompt-1",
    kind: "prompt",
    key: "prompt.chapter-draft",
    name: "Draft",
    description: "Draft",
    systemInvariants: JSON.stringify({ en: "Shared constraints" }),
    effectiveContent: JSON.stringify(content),
    defaultContent: JSON.stringify(content),
    overrideContent: null,
    clonedFromKey: null,
    version: 0,
    updatedAt: "2026-11-26",
  };
  let saved: { content: string } | undefined;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_input: unknown, init?: RequestInit) => {
      if (init?.method === "PUT") {
        saved = JSON.parse(String(init.body));
        return new Response(
          JSON.stringify({
            ...template,
            effectiveContent: saved!.content,
            overrideContent: saved!.content,
            version: 1,
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response(JSON.stringify([template]), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }),
  );
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <PromptTemplatesSection />
    </QueryClientProvider>,
  );
  const field = await screen.findByLabelText("Español");
  expect(field).toHaveAttribute("lang", "es");
  fireEvent.click(screen.getByText("prompt.chapter-draft").closest("summary")!);
  fireEvent.change(field, { target: { value: "Mi voz en español" } });
  fireEvent.click(screen.getByRole("button", { name: /save/i }));
  await waitFor(() => expect(saved).toBeDefined());
  expect(JSON.parse(saved!.content)).toEqual({
    ...content,
    es: "Mi voz en español",
  });
  expect(getLocale()).toBe("en");
});
