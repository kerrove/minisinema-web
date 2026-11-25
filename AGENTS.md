# AGENTS.md

## 1. General Development Rules

- Write clean, maintainable, scalable, and production-ready code.
- Follow SOLID principles and Feature-Sliced Design (FSD).
- Prioritize readability, simplicity, and maintainability over clever solutions.
- Follow DRY, KISS, and YAGNI principles.
- Avoid unnecessary abstractions and overengineering.
- Follow the existing project's conventions, naming rules, and code style.
- Analyze the existing implementation before making changes.
- Reuse existing components, hooks, utilities, and services whenever possible.
- Do not introduce new dependencies unless they provide a clear benefit.
- Do not modify unrelated functionality.
- Do not use temporary workarounds instead of proper solutions.
- Fix the root cause of a problem rather than its symptoms.

## 2. SOLID Principles

All implementations must follow the five SOLID principles.

### 2.1. Single Responsibility Principle (SRP)

Every component, function, class, hook, and module should have a single
clearly defined responsibility and only one reason to change.

- Separate presentation, business logic, and data fetching.
- Extract complex business logic into dedicated hooks or model modules.
- Move reusable calculations and transformations into utility functions.
- Separate API communication from UI components.
- Keep components focused on rendering and user interaction.
- Avoid functions that perform multiple unrelated operations.
- Do not create monolithic components, hooks, or services.
- Organize code according to its responsibility, not merely its file type.

A component should not simultaneously manage complex business logic,
API requests, data transformations, and an extensive UI.

### 2.2. Open/Closed Principle (OCP)

Software entities should be open for extension but closed for modification.

- Design components and modules so that new functionality can be added
  without repeatedly rewriting their existing implementations.
- Prefer composition over inheritance.
- Use configurable components instead of duplicated implementations.
- Use discriminated unions, configuration maps, or strategies when appropriate.
- Avoid excessive conditional branches for handling different behaviors.
- Preserve existing public contracts when extending functionality.
- Introduce extension points only when they solve an actual problem.

Do not create unnecessary abstractions for hypothetical future requirements.

### 2.3. Liskov Substitution Principle (LSP)

Implementations of the same abstraction must be interchangeable without
breaking the expected behavior of the application.

- Respect the contracts defined by interfaces and shared types.
- Ensure alternative implementations preserve expected behavior.
- Maintain consistent input, output, and error-handling semantics.
- Do not introduce unexpected restrictions in implementations.
- Do not return incompatible values from interchangeable functions.
- Avoid inheritance when a subtype cannot fully satisfy the parent contract.
- Ensure interchangeable components behave consistently.

Consumers must not need implementation-specific workarounds when
switching between implementations of the same abstraction.

### 2.4. Interface Segregation Principle (ISP)

Consumers should not depend on interfaces or properties they do not use.

- Prefer small, focused interfaces over large generic interfaces.
- Define component props according to the component's actual requirements.
- Avoid passing entire objects when only a few properties are needed.
- Separate unrelated API contracts and service responsibilities.
- Keep public interfaces minimal and explicit.
- Avoid unnecessary optional properties in shared interfaces.
- Use TypeScript utility types when they improve clarity.

Each interface should represent a coherent responsibility.

### 2.5. Dependency Inversion Principle (DIP)

High-level business logic should not depend directly on low-level
implementation details. Both should depend on appropriate abstractions.

- Keep business logic independent from transport and infrastructure details.
- Do not tightly couple components to specific HTTP clients or providers.
- Encapsulate external API communication within dedicated API modules.
- Use dependency injection where it provides meaningful benefits.
- Depend on stable contracts rather than concrete implementations.
- Keep modules independently testable.
- Avoid unnecessary coupling between unrelated features.

Do not introduce dependency injection containers or additional abstraction
layers when simple composition provides an adequate solution.

## 3. Architecture: Feature-Sliced Design (FSD)

The application must follow Feature-Sliced Design.

### 3.1. Layers

Use the following layers when required:

- `app` — application initialization, providers, routing, and global styles.
- `pages` — complete application pages or page-level compositions.
- `widgets` — independent, meaningful blocks of the interface.
- `features` — user actions and business-related functionality.
- `entities` — domain entities, their models, and representations.
- `shared` — reusable infrastructure and domain-independent functionality.

Do not introduce empty layers or directories without a concrete purpose.

### 3.2. Dependency Rules

Dependencies must follow the layer hierarchy:

    app
      ↓
    pages
      ↓
    widgets
      ↓
    features
      ↓
    entities
      ↓
    shared

- Higher layers may import from lower layers.
- Lower layers must never import from higher layers.
- A slice must not import from another slice on the same layer.
- Use documented FSD exceptions only when genuinely necessary.
- Avoid circular dependencies.
- Never bypass architectural boundaries for convenience.
- Keep domain-specific logic out of the `shared` layer.

### 3.3. Slice Structure

Organize slices into semantic segments:

    features/
      authentication/
        api/
        model/
        ui/
        lib/
        config/
        index.ts

Segment responsibilities:

- `ui` — components, visual elements, and presentation logic.
- `model` — state, business logic, hooks, schemas, and domain behavior.
- `api` — requests, DTOs, and API-related transformations.
- `lib` — slice-specific helpers and utility functions.
- `config` — configuration and constants.

Create only the segments that the slice actually requires.

### 3.4. Public API

- Expose each slice through an explicit public API, usually `index.ts`.
- Import other slices through their public APIs.
- Do not access private implementation files of another slice.
- Export only what external consumers actually need.
- Prefer explicit named exports over wildcard exports.
- Use direct relative imports within the same slice when appropriate.
- Avoid unnecessary barrel files and circular dependencies.

### 3.5. Next.js Integration

When working with Next.js:

- Preserve Next.js routing and framework-specific conventions.
- Keep App Router route files focused on routing and page composition.
- Separate the framework routing layer from FSD page implementations.
- Prefer Server Components where client-side interactivity is unnecessary.
- Use `"use client"` only where required.
- Maintain clear server-side and client-side boundaries.
- Never expose server-only dependencies or secrets to client code.

## 4. File Size and Code Decomposition

### 4.1. Maximum File Length

Every manually maintained source code file must contain no more than
300 physical lines, including imports, comments, and blank lines.

Generated files, lockfiles, and machine-generated assets are exempt.

The 300-line limit is a hard limit, not a target.

- Prefer smaller, focused files whenever possible.
- Refactor a file before exceeding the limit.
- Do not remove formatting or compress code to bypass the limit.
- Do not move unrelated responsibilities into arbitrary files.
- Maintain meaningful boundaries during decomposition.

### 4.2. Decomposition Rules

When a file becomes too large, extract its responsibilities into:

- Custom hooks — stateful or reusable React logic.
- Subcomponents — independent UI sections.
- Utility functions — calculations and data transformations.
- API modules — network requests and transport logic.
- Model modules — business logic and state management.
- Types — complex interfaces and type declarations.
- Constants — meaningful configuration and static values.
- Validation schemas — form and data validation.

Extract functionality based on responsibility, not just line count.

Avoid excessive fragmentation into trivial files that make the codebase
harder to understand.

### 4.3. Component Responsibilities

- Keep JSX readable and declarative.
- Avoid deeply nested JSX and conditional expressions.
- Extract complex interface sections into meaningful subcomponents.
- Keep business logic outside presentation-only components.
- Use descriptive component and hook names.
- Do not duplicate components with minor visual differences.

## 5. TypeScript and Code Quality

- Use strict TypeScript typing.
- Avoid `any`, `@ts-ignore`, and unsafe type assertions.
- Prefer `unknown` when a value's type is genuinely unknown.
- Use explicit types for public contracts and API responses.
- Allow TypeScript to infer obvious local types.
- Use descriptive names for variables, functions, and types.
- Avoid magic numbers and unexplained string literals.
- Prefer early returns over excessive nesting.
- Avoid duplicated business logic.
- Handle errors explicitly.
- Remove unused imports, variables, and unreachable code.
- Write comments that explain decisions rather than obvious operations.
- Avoid unnecessary comments and generated documentation noise.

## 6. React Development Rules

- Follow the Rules of Hooks.
- Prefer composition over large configurable components.
- Avoid storing values that can be derived from existing state.
- Do not use `useEffect` when ordinary computation is sufficient.
- Do not introduce unnecessary global state.
- Keep state as close as possible to its consumers.
- Use stable and meaningful keys when rendering lists.
- Keep side effects separate from rendering logic.
- Use memoization only when it provides a measurable or clear benefit.
- Handle loading, error, empty, and success states.
- Reuse the existing state-management and data-fetching solutions.

## 7. UI/UX and Visual Design

### 7.1. Core Design Philosophy

The interface must look like a professionally designed, intentional,
human-crafted product rather than a generic AI-generated template.

Every visual decision must serve usability, hierarchy, brand identity,
or the actual purpose of the product.

Prioritize distinctive, coherent, and context-appropriate design.

### 7.2. Avoid Generic AI Design Patterns

Avoid the following unless explicitly justified by the design direction:

- Excessive gradients, especially generic purple and blue gradients.
- Unnecessary glassmorphism and backdrop blur effects.
- Excessive rounded corners.
- Generic card grids and repetitive card-based layouts.
- Oversized hero headings without meaningful content.
- Decorative floating shapes, glowing blobs, and background orbs.
- Excessive shadows, borders, and visual effects.
- Unnecessary badges, pills, labels, and decorative icons.
- Excessive whitespace that reduces information density.
- Generic dashboard layouts that do not match the product.
- Repetitive marketing sections and meaningless placeholder content.
- Unnecessary animations and decorative transitions.
- Emoji used as a substitute for professional interface icons.

These are not absolute bans. Use them only when they contribute to
a deliberate and coherent visual identity.

### 7.3. Visual Hierarchy and Layout

- Establish a clear hierarchy through typography, spacing, and contrast.
- Use consistent alignment and spacing systems.
- Choose layouts based on content rather than visual trends.
- Maintain balanced information density.
- Use cards only when content requires a distinct visual boundary.
- Avoid placing every interface element inside a separate container.
- Prefer intentional composition over decorative complexity.
- Use realistic content and meaningful interface labels.

### 7.4. Typography and Colors

- Maintain a consistent typographic scale.
- Use readable font sizes and appropriate line heights.
- Avoid excessive font weights and arbitrary text sizes.
- Use a controlled, coherent color palette.
- Reserve accent colors for meaningful actions and states.
- Ensure sufficient contrast and readability.
- Reuse existing design tokens instead of inventing new values.
- Avoid arbitrary colors, spacing, and border-radius values.

### 7.5. Interaction and Responsiveness

- Ensure layouts work across mobile, tablet, and desktop devices.
- Do not treat mobile layouts as compressed desktop layouts.
- Provide clear hover, focus, active, disabled, and loading states.
- Ensure keyboard accessibility and visible focus indicators.
- Use semantic HTML and accessible form controls.
- Use animations purposefully and respect reduced-motion preferences.
- Prevent layout shifts and unnecessary visual distractions.

### 7.6. Existing Design System

- Preserve the project's established visual identity.
- Reuse existing UI primitives, components, tokens, and icon libraries.
- Do not redesign unrelated interfaces without explicit permission.
- When a reference design is provided, follow it as closely as possible.
- Do not add decorative elements absent from the reference without reason.

## 8. Performance and Reliability

- Avoid unnecessary network requests and component re-renders.
- Use appropriate caching and request deduplication.
- Avoid unnecessarily large client-side bundles.
- Use lazy loading when it provides a meaningful benefit.
- Optimize images, fonts, and static assets.
- Clean up subscriptions, timers, and event listeners.
- Validate data at external system boundaries.
- Never hardcode credentials, tokens, or secrets.

## 9. Agent Workflow

Before implementation:

- Inspect the existing architecture and relevant code.
- Identify reusable functionality and project conventions.
- Determine the appropriate FSD layer and slice.
- Choose the simplest maintainable implementation.

During implementation:

- Keep changes focused on the requested task.
- Preserve existing functionality and public contracts.
- Follow SOLID, FSD, and the 300-line limit.
- Do not introduce unnecessary dependencies or architectural changes.

After implementation:

- Review the complete diff.
- Verify architectural boundaries and file lengths.
- Run available type checks, linting, tests, and builds.
- Verify loading, error, empty, and responsive states where relevant.
- Fix issues introduced by the implementation.
- Report any unresolved problems or checks that could not be performed.

Never claim that a check has passed unless it was actually performed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
