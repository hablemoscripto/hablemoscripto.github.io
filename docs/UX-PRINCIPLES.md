# Classroom UX principles

Use these review questions for every [roadmap milestone](REDESIGN-ROADMAP.md). The Spanish strings illustrate intent and require testing in their actual layout.

## 1. Can the student tell what to do next?

Give the most useful available action the strongest visual treatment. For a first visit, show the outcome and total time. For a return, show the activity and place. Let search, the course map and review remain reachable without competing for first attention.

## 2. Can the student tell what the platform knows?

| Situation | Suggested message | Recovery |
|---|---|---|
| First visit confirmed | “Tu primera lección · 18 min” | Empezar |
| Progress loading | “Consultando tu avance…” | Reserve space. Avoid flashing a zero |
| Progress unavailable | “No pudimos cargar tu avance.” | Reintentar |
| Save pending | “Guardando tu resultado…” | Keep the submitted answers visible |
| Save failed | “Aprobaste el quiz. Aún falta guardar el resultado.” | Reintentar guardado |
| Prerequisite missing | “Primero completa Breve historia del dinero.” | Abrir esa lección |
| Purchase needed and confirmed | “Este nivel está incluido en los dos planes de pago.” | Comparar planes |
| Entitlement unknown | “Estamos verificando tu acceso.” | Reintentar or return to free material |
| Payment awaiting confirmation | “Estamos revisando el pago. Conserva tu referencia.” | Check status or contact support |

Always separate a successfully calculated score from a persisted completion. When a device can restore only part of the experience, say exactly what will survive.

## 3. Can a learner leave and return safely?

Preserve explicit destinations through signup, including the public reader’s quiz link and a selected paid plan. After a detour into help or search, return focus to the previous control. A saved question should be visible when restored. Offer an intentional way to return to the reading. Test navigation by link, Back, refresh and direct entry separately.

## 4. Is the feedback useful without the tutor?

Name the misconception and provide a relevant example or section. AI guidance supplements a complete explanation. Keep feedback readable if chat is unavailable. Wrong answers can lead to a retry without a sales interruption. Avoid guilt around inactivity and streaks.

## 5. Are progress and price honest?

Separate reading position, responses, saved passes, required path and optional practice. When payment applies, show the billed currency, included levels and any remaining prerequisites before checkout. Confirm access before showing an upgrade. Do not describe planned community features as immediately available.

## 6. Does the page work with different input methods?

Check visible focus, predictable tab order, dialog dismissal and focus restoration. Keep keyboard access to question choices and ordering controls. Confirm that dynamic feedback is announced without moving the student away from the task. Test short and long content on a narrow phone. Use the [component checklist](DESIGN-SYSTEM.md) for measurements.

## Orientation across classroom views

Use the [permanent information architecture](PRODUCT-VISION.md#permanent-classroom-information-architecture). A student can finish Intermedio, open the certificate, start Avanzado and still have five optional lessons to explore. Test all four statements on one account. Ask what completing the optional lessons changes. Check the answer in search, on the level page and in Mi progreso.

When a lesson is locked, explain the condition and provide a route to the earliest actionable requirement. Preserve the search term on a detour into the requirement explanation. Never infer a missing lesson from an unavailable progress read. Recheck rapid Escape followed by immediate input, activation from the phone menu and return focus after any dialog.
