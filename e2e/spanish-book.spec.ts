import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("writes and exports a Spanish book while keeping the Chinese interface", async ({
  page,
}, testInfo) => {
  const title = `El faro-${testInfo.project.name}-${Date.now()}`;
  const body = "—¿Qué ocurrió? —preguntó Lucía.\n\n¡El niño volvió!";
  await page.goto("/shelf");
  await page.getByRole("button", { name: /空白建书/ }).click();
  await page.getByLabel("书名").fill(title);
  await page.locator("#create-language").selectOption("es");
  await page.getByRole("button", { name: "创建并入藏" }).click();
  await expect(page).toHaveURL(/\/projects\/[^/]+\/overview$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await page.getByRole("link", { name: "前往故事" }).click();
  await page.getByRole("button", { name: "查看大纲" }).click();
  await page.getByLabel("类型").selectOption({ label: "章节" });
  await page.getByLabel("标题").fill("Capítulo I");
  await page.getByRole("button", { name: "保存", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("已写入服务端");
  await page.getByLabel("编辑对象").selectOption({ label: "Capítulo I" });
  await page.getByRole("link", { name: "去写作台写本章" }).click();
  await page.getByRole("button", { name: "创建", exact: true }).click();
  const editor = page.getByLabel("Markdown 正文编辑器");
  await expect(editor).toHaveAttribute("lang", "es");
  await editor.fill(body);
  const saved = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      /\/versions$/.test(new URL(response.url()).pathname),
  );
  await page.getByRole("button", { name: "保存新版本" }).click();
  expect((await saved).ok()).toBe(true);
  await expect(page.locator(".studio__desk-stat")).toContainText("7 词");
  await page.reload();
  await expect(editor).toHaveValue(body);
  await expect(editor).toHaveAttribute("lang", "es");
  await page.getByRole("link", { name: "前往交付" }).click();
  const downloading = page.waitForEvent("download");
  await page.getByRole("button", { name: "以 Markdown 导出当前作品" }).click();
  const download = await downloading;
  expect(await readFile((await download.path())!, "utf8")).toContain(body);
});
