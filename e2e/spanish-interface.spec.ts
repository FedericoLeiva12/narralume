import { expect, test } from "@playwright/test";

test.use({ locale: "es-AR" });

for (const bookLanguage of ["en", "zh-CN"] as const) {
  test(`keeps the Spanish interface independent of a ${bookLanguage} book`, async ({
    page,
  }, testInfo) => {
    const title = `Book-${bookLanguage}-${testInfo.project.name}-${Date.now()}`;
    await page.goto("/shelf");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(
      page.getByRole("heading", { name: "Biblioteca", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: /Libro en blanco/ }).click();
    await page.locator("#create-title").fill(title);
    await page.locator("#create-language").selectOption(bookLanguage);
    await page
      .getByRole("button", { name: "Crear y agregar a la biblioteca" })
      .click();
    await expect(page).toHaveURL(/\/projects\/[^/]+\/overview$/);
    const projectId = new URL(page.url()).pathname.split("/")[2]!;

    await page.goto(`/settings?project=${projectId}`);
    await expect(
      page.getByRole("heading", { name: "Idioma de la interfaz", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "English", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", { name: "Interface language", exact: true }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Español", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    expect(
      await page.evaluate(() => localStorage.getItem("narralume:ui-locale")),
    ).toBe("es");
    const overview = await (
      await page.request.get(`/api/projects/${projectId}/overview`)
    ).json();
    expect(overview.project.language).toBe(bookLanguage);
    expect(overview.project.title).toBe(title);

    await page.goto(`/projects/${projectId}/bible`);
    await page
      .getByRole("button", { name: "Ver Esquema", exact: true })
      .click();
    await page
      .getByRole("combobox", { name: "Tipo", exact: true })
      .selectOption("chapter");
    await page.getByLabel("Título", { exact: true }).fill("Chapter I");
    await page.getByRole("button", { name: "Guardar", exact: true }).click();
    await expect(page.getByRole("status")).toContainText(
      "Guardado en el servidor",
    );
    await page
      .getByLabel("Elemento que se desea editar")
      .selectOption({ label: "Chapter I" });
    await page
      .getByRole("link", { name: "Escribir este capítulo en el escritorio" })
      .click();
    await page.getByRole("button", { name: "Crear", exact: true }).click();
    await expect(
      page.getByLabel("Editor del manuscrito en Markdown"),
    ).toHaveAttribute("lang", bookLanguage);

    await page.goto(`/projects/${projectId}/delivery`);
    await expect(
      page.getByText("No se definió la promesa al lector.", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText("Promesa al lector definida", { exact: true }),
    ).toBeVisible();
    await expect(page.locator(".delivery__gates")).not.toContainText(
      /[\u4e00-\u9fff]/,
    );
    const entity = await page.request.post(
      `/api/projects/${projectId}/entities`,
      {
        data: { type: "character", name: "角色 Ana" },
      },
    );
    expect(entity.ok()).toBe(true);
    await page.goto(`/projects/${projectId}/lab`);
    await page
      .getByLabel("Cambio que se desea evaluar")
      .fill("Mover a 角色 Ana");
    await page
      .getByRole("button", { name: "Previsualizar impacto", exact: true })
      .click();
    await expect(page.locator(".lab__finding strong")).toHaveText("角色 Ana");
    await expect(page.locator(".lab__finding-detail")).toHaveText(
      "Personaje o elemento · Afecta al personaje o elemento «角色 Ana» y a sus hechos relacionados.",
    );
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
}
