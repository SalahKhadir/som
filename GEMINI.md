<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.gemini/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.gemini/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.gemini/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.gemini/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.gemini/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.gemini/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->

## Sounds of Morocco v2

- Read [Project vision](docs/PROJECT_VISION.md) for the creative direction and current scope.
- Use [Design system](docs/DESIGN_SYSTEM.md) as the brand direction for UI work. Apply the installed AntiSlop skills alongside it.
- Read [Animation guidelines](docs/ANIMATION_GUIDELINES.md) before choosing a motion technique. Use [Animation references](docs/ANIMATION_REFERENCES.md) to review individual examples, dependencies, and reuse terms.
- Use approved SOM assets and verified content. Leave missing brand values pending and confirm web embedding rights before using paid font files.
- Phase 0 covers documentation and agent configuration. Homepage, navigation, footer, animation implementation, and content migration belong to later phases. Add third-party code only when an approved feature needs it and its terms permit the intended use.

For Next.js implementation, follow the installed version's rules in [AGENTS.md](AGENTS.md) and consult the relevant guides in `node_modules/next/dist/docs/` before writing code.
