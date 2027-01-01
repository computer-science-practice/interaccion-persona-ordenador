# Interacción Persona-Ordenador

Asignatura de Interacción Persona-Ordenador de **Computer Science Practice**, un proyecto con
material de refuerzo para el Grado en Ingeniería Informática. Explica cómo diseñar programas que se
entiendan y que pueda usar todo el mundo: cómo percibimos y nos equivocamos, cómo se organiza una
pantalla, cómo se investiga con personas, la accesibilidad y las pruebas. El contenido sigue los
planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/interaccion-persona-ordenador/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con pantallas dibujadas. |
| Conceptos | Una ficha por concepto. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 45 por tema, de tres niveles, con pistas y corrección al momento, y entre 6 y 10 más para escribir, sin nota. Un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas: ocho con nota y dos para escribir. |
| Proyectos | Diseñar una aplicación desde cero, y revisar y arreglar una web con fallos, con solución. |
| Plantillas | Guion de entrevista, ficha de persona, plan de prueba e informes, en Word. |
| Herramientas | Contraste entre dos colores, puntuación del SUS y lista para revisar la accesibilidad. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veinticinco temas en seis bloques:

**Qué es**

1. [Interacción, usabilidad y experiencia de usuario](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-1/)
2. [De las órdenes escritas a la voz: un poco de historia](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-2/)
3. [Estilos de interacción y dispositivos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-3/)

**Las personas**

4. [Percibir y prestar atención](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-4/)
5. [Recordar y decidir](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-5/)
6. [Por qué nos equivocamos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-6/)
7. [Modelos mentales, metáforas y pistas de uso](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-7/)

**Diseñar la interfaz**

8. [Principios de un buen diseño](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-8/)
9. [Organizar la pantalla](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-9/)
10. [Color, letra e iconos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-10/)
11. [Textos y formularios](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-11/)
12. [Menús, navegación y búsqueda](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-12/)
13. [Diseñar para móvil y para cualquier pantalla](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-13/)
14. [Diseño honesto: los patrones engañosos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-14/)

**Diseñar con las personas**

15. [El diseño centrado en el usuario](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-15/)
16. [Investigar: entrevistas, encuestas y observación](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-16/)
17. [Personas, escenarios y recorridos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-17/)
18. [Tareas y flujos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-18/)
19. [Prototipos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-19/)

**Diseñar para todos**

20. [Diversidad y diseño universal](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-20/)
21. [Las normas de accesibilidad](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-21/)
22. [Revisar la accesibilidad de una web](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-22/)

**Evaluar**

23. [Evaluar con expertos](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-23/)
24. [Pruebas con usuarios](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-24/)
25. [Medir y comparar](https://computer-science-practice.github.io/interaccion-persona-ordenador/temario/tema-25/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las pantallas se dibujan al compilar, a partir de los datos escritos en el temario y en los
ejercicios. Las que tienen fallos a propósito llevan un aviso. La configuración común, el
encabezado, el pie y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
