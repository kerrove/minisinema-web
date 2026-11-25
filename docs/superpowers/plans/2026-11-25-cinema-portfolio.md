# «СнимиСинема» Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Собрать адаптивный одностраничный сайт продюсерского центра по материалам 14-страничной PDF-презентации.

**Architecture:** Route-файл Next.js остаётся тонкой композицией страницы. Контент и типы живут в `entities/project`, крупные секции — в `widgets`, общие визуальные примитивы — в `shared/ui`; глобальные токены и responsive-правила — в `app/globals.css`.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, CSS Modules не добавляются.

**Spec:** `docs/superpowers/specs/2026-11-25-cinema-portfolio-design.md`

## Global Constraints

- Не добавлять runtime-зависимости.
- Каждый вручную поддерживаемый source-файл — не более 300 строк.
- Не изменять пользовательские правки в `AGENTS.md` и `next.config.ts`.
- Сохранить русский контент и исходный PDF для скачивания.
- Соблюдать FSD и импортировать срезы через публичные API.

## Review Focus

- Навигация с клавиатуры: все ссылки и кнопки получают заметный фокус.
- Узкий экран 320 px: текст и карточки не создают горизонтальный overflow.
- Отключённые анимации: контент остаётся видимым при `prefers-reduced-motion`.
- Недоступный PDF: основная страница остаётся полноценной, ссылка имеет понятную подпись.
- Длинные русские названия: корректно переносятся без обрезания.

---

### Task 1: Контентная модель и общие примитивы

**Files:**
- Create: `src/entities/project/model/types.ts`
- Create: `src/entities/project/model/projects.ts`
- Create: `src/entities/project/model/projects.test.ts`
- Create: `src/entities/project/index.ts`
- Create: `src/shared/ui/brand-mark/brand-mark.tsx`
- Create: `src/shared/ui/brand-mark/index.ts`
- Create: `src/shared/ui/film-strip/film-strip.tsx`
- Create: `src/shared/ui/film-strip/index.ts`
- Create: `src/shared/ui/index.ts`

**Interfaces:**
- Produces: `Project`, `projects`, `BrandMark`, `FilmStrip`.

- [ ] Написать тест контентного контракта и увидеть ожидаемый FAIL из-за отсутствующего модуля.
- [ ] Создать строгие типы и массив данных пяти основных проектов и трёх новых форматов.
- [ ] Создать семантический логотип и CSS-перфорацию плёнки без изображений.
- [ ] Запустить `bun test`; ожидается PASS.
- [ ] Запустить `bunx tsc --noEmit`; ожидается exit code 0.

### Task 2: Секции проектов и доверия

**Files:**
- Create: `src/widgets/projects/ui/projects-section.tsx`
- Create: `src/widgets/projects/index.ts`
- Create: `src/widgets/formats/ui/formats-section.tsx`
- Create: `src/widgets/formats/index.ts`
- Create: `src/widgets/credibility/ui/credibility-section.tsx`
- Create: `src/widgets/projects/ui/projects-section.test.tsx`
- Create: `src/widgets/credibility/index.ts`
- Copy: `asset.pdf` to `public/snimi-cinema-presentation.pdf`

**Interfaces:**
- Consumes: `projects`, `BrandMark`, `FilmStrip`.
- Produces: `ProjectsSection`, `FormatsSection`, `CredibilitySection`.

- [ ] Написать тест серверного рендера проектных секций и увидеть ожидаемый FAIL из-за отсутствующих компонентов.
- [ ] Реализовать адаптивные проектные сцены с изображениями, извлечёнными из исходного PDF.
- [ ] Добавить секцию новых форматов и компактную секцию подтверждений.
- [ ] Скопировать исходный PDF в `public` и добавить ссылку на скачивание.
- [ ] Запустить `bun test`; ожидается PASS.
- [ ] Запустить `bunx tsc --noEmit`; ожидается exit code 0.

### Task 3: Первый экран, команда и сборка страницы

**Files:**
- Create: `src/widgets/hero/ui/hero.tsx`
- Create: `src/widgets/hero/index.ts`
- Create: `src/widgets/people/ui/people-section.tsx`
- Create: `src/widgets/hero/ui/hero.test.tsx`
- Create: `src/widgets/people/index.ts`
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: все публичные API предыдущих задач.
- Produces: готовую страницу `/` и корректные metadata.

- [ ] Написать тест серверного рендера hero и увидеть ожидаемый FAIL из-за отсутствующего компонента.
- [ ] Собрать первый экран с навигацией, тезисом и CTA.
- [ ] Добавить авторов, команду и финальный контактный блок.
- [ ] Скомпоновать route-файл без бизнес-логики.
- [ ] Запустить `bun test`; ожидается PASS.
- [ ] Запустить `bunx tsc --noEmit`; ожидается exit code 0.

### Task 4: Визуальная система, адаптивность и проверка

**Files:**
- Modify: `src/app/globals.css`
- Modify: `DESIGN.md`

**Interfaces:**
- Consumes: semantic class names всех UI-компонентов.
- Produces: финальный responsive-визуал и зафиксированные токены.

- [ ] Реализовать токены, сетку, плёночные паттерны, фокус и reduced-motion.
- [ ] Проверить desktop и mobile в браузере; исправить overflow и визуальные расхождения.
- [ ] Запустить `node C:\Users\kiril\.agents\skills\impeccable\scripts\detect.mjs --json src/app src/widgets src/shared` один раз.
- [ ] Запустить `bun run lint`, `bunx tsc --noEmit` и `bun run build`; все команды должны завершиться с exit code 0.
- [ ] Проверить `git diff --check`, размер файлов и итоговый diff.

