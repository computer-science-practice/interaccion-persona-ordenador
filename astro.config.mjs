// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'interaccion-persona-ordenador',
	parts: [
		{ label: { es: 'Qué es', en: 'What it is' }, topics: [1, 2, 3] },
		{ label: { es: 'Las personas', en: 'People' }, topics: [4, 5, 6, 7] },
		{ label: { es: 'Diseñar la interfaz', en: 'Designing the interface' }, topics: [8, 9, 10, 11, 12, 13, 14] },
		{ label: { es: 'Diseñar con las personas', en: 'Designing with people' }, topics: [15, 16, 17, 18, 19] },
		{ label: { es: 'Diseñar para todos', en: 'Designing for everyone' }, topics: [20, 21, 22] },
		{ label: { es: 'Evaluar', en: 'Evaluating' }, topics: [23, 24, 25] },
	],
	hci: true,
	name: { es: 'Interacción Persona-Ordenador', en: 'Human-Computer Interaction' },
	starlight: {
		customCss: [
			'./src/styles/interaccion-persona-ordenador.css',
		],
	},
	description: {
		es: 'Diseñar programas que se entiendan y que pueda usar todo el mundo: cómo percibimos y nos equivocamos, cómo se organiza una pantalla, cómo se investiga con personas, accesibilidad y pruebas, con pantallas dibujadas y ejercicios que se corrigen al momento.',
		en: 'Designing programs that make sense and that everyone can use: how we perceive and make mistakes, how to organise a screen, how to do research with people, accessibility and testing, with drawn screens and exercises that are checked instantly.',
	},
});
