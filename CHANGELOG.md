# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1157 Children's Diary (Diário de Crianças),
  family 11xx Pessoas, Cuidado & Bem-Estar.
- Daily entries {data, humor 1–5, sono_h, apetite 1–5, sintomas[],
  marco?} become mood/sleep/appetite averages, a trend (second half
  vs first half), symptom days, most frequent symptoms, milestones,
  best/hardest day and gentle, non-medical recommendation codes.
- CLI: `demo`, `diary <diario.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` reports.
- Local API on 127.0.0.1:11570 (`/api/health`, `/api/demo`,
  `POST /api/diary`) and a trilingual magenta pill-column page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (14 fictional days, 2026-12-04 → 2026-12-17)
  and chart. Honest caveat everywhere: it does not replace a
  pediatrician; persistent or severe symptoms mean seeking care.
