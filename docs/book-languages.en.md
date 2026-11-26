# Write a book in Spanish

Choose **Español** in the book's language selector when creating or editing a book on the bookshelf. Blank creation, AI-guided creation and manuscript imports into that book use the same language setting. The interface is available in Chinese, English, and Spanish. Choose its language separately under Settings → Interface language; this browser preference does not change the book's language, manuscript, or model-output language.

Spanish applies to generated prose, plans, summaries, reviews, assistant replies, co-writing, import analysis and style extraction. Existing manuscript text and exact evidence quotations are preserved. Regional tags such as `es-AR` and `es-ES` normalize to `es`; the writing instructions preserve the author's established regional voice rather than forcing a particular dialect.

Finish or cancel active and resumable tasks before changing a book's language. Changing the setting affects subsequent work; it does not translate existing chapters or rewrite saved candidates.

Spanish and English chapter targets and progress counts use words. Chinese retains its historical character count. Explicit character-based safety limits, selection offsets and export quality metrics named `manuscriptCharacters` remain character-based.

Plain-text imports recognize `Capítulo 1`, `Capitulo IV`, `Prólogo`, `Epílogo` and Markdown headings. EPUB and DOCX exports carry the book's language and preserve accents and dialogue punctuation. Project bundles, duplication and snapshots preserve the language.

## Interface language is a separate preference

The UI locale registry lives in `apps/web/src/i18n/index.ts`, independently of `PROJECT_LANGUAGES`. It detects supported browser languages (including regional tags such as `es-AR`) unless a saved choice exists in `narralume:ui-locale`. Selecting a language persists that choice even when it already matches the detected language. English remains the fallback for unsupported browser languages or missing messages.

Spanish messages are in `apps/web/src/i18n/es/`; TypeScript checks their shape against the existing catalogs, and tests check all keys and interpolation variables. Deterministic delivery diagnostics carry stable codes so UI translation never needs to rewrite author text or translate the stored book.

## Add another book language

The implementation separates book languages from UI translation and from the language used to express internal model instructions.

| Location                                                | Responsibility                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/domain/src/language.ts`                       | Add the canonical tag to `PROJECT_LANGUAGES` and its profile: native label, measurement unit and output-language/craft policy. Regional tags for a supported base language normalize to that base.                                                                                        |
| `packages/contracts/src/story.ts`                       | The API derives supported values from that registry. Unsupported languages are rejected. No SQLite schema migration is needed to add a tag.                                                                                                                                               |
| `packages/narrative/src/prompt-language.ts`             | Select an exact-language override, otherwise the shipped instructions for that language, otherwise shared English instructions. Always append the profile's output policy after the craft and structural constraints. Context data uses `textFor`, without acquiring system instructions. |
| `packages/harness/src/prompt-defaults.ts`               | Register language-specific craft where needed. Spanish defaults live in `spanish-prompts.ts`; the structural invariants can use the shared English fallback.                                                                                                                              |
| `apps/web/src/workspaces/settings/prompt-templates.tsx` | Fields come from the book-language registry. Saving preserves additional language keys, including languages not yet exposed as book options. UI locales are independent.                                                                                                                  |
| `packages/services/src/book-copy.ts`                    | Add text written into imports and exports. The shared English fallback is available for additional languages.                                                                                                                                                                             |
| `packages/narrative/src/prose-lint.ts`                  | Add only calibrated language-specific checks. Existing Chinese heuristics must not run against other languages.                                                                                                                                                                           |
| `packages/persistence/src/long-novel-copy.ts`           | Translate deterministic prediction text while preserving the shared generation rules and source data. Memory titles in `long-novel-repository.ts` follow the book language.                                                                                                               |

Impact-preview explanations use translation codes and variables so the interface language can change without rewriting source labels or book content.

Keep JSON keys, enum values, IDs, offsets and literal source evidence stable across languages. Internal context annotations may remain in another language; the system output policy explicitly separates those annotations from author-facing output.

Legacy plain-text prompt overrides apply only to Chinese. Older bilingual JSON remains valid; a missing or blank Spanish override uses the shipped Spanish instructions. Startup refreshes official defaults without overwriting user overrides. Future-language keys survive serialization and UI edits.

Verify a new language through API creation/update, all model-output paths, template edit/save, chapter continuation, chapter import, export metadata, word/character counting, retrieval, duplication and bundle/snapshot restoration. Check both interface languages independently. Model-stub tests verify request assembly and persistence; literary quality and provider-specific generation still require a representative real-model evaluation.
