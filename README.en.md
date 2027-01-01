# Human-Computer Interaction

The Human-Computer Interaction course of **Computer Science Practice**, a project with study
material for the Computer Engineering degree. It explains how to design programs that make sense and
that everyone can use: how we perceive and make mistakes, how to organise a screen, how to do
research with people, accessibility and testing. The content follows the curricula of Spanish
universities.

Website: https://computer-science-practice.github.io/interaccion-persona-ordenador/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with drawn screens. |
| Concepts | One card per concept. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 45 per topic, at three levels, with hints and instant marking, and 6 to 10 more to write, not marked. An exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose: eight marked and two to write. |
| Projects | Designing an app from scratch, and reviewing and fixing a website with faults, with solutions. |
| Templates | Interview script, persona card, test plan and reports, in Word. |
| Tools | Contrast between two colours, SUS score and a checklist for reviewing accessibility. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-five topics in six blocks:

**What it is**

1. [Interaction, usability and user experience](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-1/)
2. [From typed commands to voice: a little history](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-2/)
3. [Interaction styles and devices](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-3/)

**People**

4. [Perceiving and paying attention](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-4/)
5. [Remembering and deciding](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-5/)
6. [Why we make mistakes](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-6/)
7. [Mental models, metaphors and clues for use](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-7/)

**Designing the interface**

8. [Principles of good design](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-8/)
9. [Organising the screen](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-9/)
10. [Colour, type and icons](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-10/)
11. [Texts and forms](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-11/)
12. [Menus, navigation and search](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-12/)
13. [Designing for mobile and for any screen](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-13/)
14. [Honest design: deceptive patterns](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-14/)

**Designing with people**

15. [User-centred design](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-15/)
16. [Research: interviews, surveys and observation](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-16/)
17. [Personas, scenarios and journeys](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-17/)
18. [Tasks and flows](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-18/)
19. [Prototypes](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-19/)

**Designing for everyone**

20. [Diversity and universal design](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-20/)
21. [Accessibility standards](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-21/)
22. [Reviewing the accessibility of a website](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-22/)

**Evaluating**

23. [Evaluating with experts](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-23/)
24. [User testing](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-24/)
25. [Measuring and comparing](https://computer-science-practice.github.io/interaccion-persona-ordenador/en/temario/tema-25/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

The screens are drawn at build time, from the data written in the lessons and the exercises. Those
with deliberate faults carry a notice. The shared configuration, header, footer and deployment come
from the shared [toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
