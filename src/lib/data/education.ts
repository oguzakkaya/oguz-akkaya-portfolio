import Assets from './assets';
import type { Education } from '../types';

export const items: Array<Education> = [
	{
		degree: 'Erasmus Exchange Program - Computer Engineering',
		description:
			"Participated in an exchange program, focusing on international collaboration and advanced topics in computer science. Enhanced technical skills and gained a global perspective on technology.",
		location: 'Jaén, Spain',
		logo: Assets.Ujaen,
		name: 'Erasmus Exchange Program',
		organization: 'Universidad de Jaén',
		period: { from: new Date(2016, 0, 1), to: new Date(2016, 6, 1) },
		shortDescription: 'Focused on advanced computer science topics while participating in an international exchange program.',
		slug: 'erasmus-computer-engineering',
		subjects: ['Java', 'Data Science', 'Artificial Intelligence', 'Spanish', 'Project Collaboration']
	},
	{
		degree: "Bachelor's Degree in Computer Engineering",
		description:
			"Focused on software development, system design, and advanced programming concepts. Gained a comprehensive understanding of computer systems and hands-on experience in various development projects.",
		location: 'Duzce, Turkey',
		logo: Assets.Duzce,
		name: 'Bachelor of Computer Engineering',
		organization: 'Düzce University',
		period: { from: new Date(2012, 8, 1), to: new Date(2017, 6, 1) },
		shortDescription: 'Completed an extensive program in computer engineering, specializing in software development and system design.',
		slug: 'bachelor-computer-engineering',
		subjects: ['C', 'Java', 'Python', 'Data Structures', 'Algorithms', 'Microcontrollers', 'Project Management']
	}
];

export const title = 'Education';