import Assets from './assets';
import type { Education } from '../types';

export const items: Array<Education> = [
	{
		degree: 'Erasmus+ Exchange Programme - Computer Engineering',
		description:
			'Participated in the Erasmus+ exchange programme at the University of Jaén, with coursework in iOS programming and Unity game development. Achieved Spanish language proficiency at A2 level while gaining a global perspective on technology and international collaboration.',
		location: 'Jaén, Spain',
		logo: Assets.Ujaen,
		name: 'Erasmus+ Exchange Programme',
		organization: 'University of Jaén',
		period: { from: new Date(2016, 0, 1), to: new Date(2016, 5, 30) },
		shortDescription: 'Coursework in iOS programming and Unity game development, with Spanish language proficiency at A2 level.',
		slug: 'erasmus-computer-engineering',
		subjects: ['iOS Programming', 'Unity Game Development', 'Spanish', 'International Collaboration']
	},
	{
		degree: 'B.Sc. in Computer Engineering',
		description:
			'Focused on software development, system design, and advanced programming concepts. Graduation project: GPS and Gyroscope Supported Valuable Transport Tracking System. Served on the IEEE Student Branch Executive Board.',
		location: 'Duzce, Turkey',
		logo: Assets.Duzce,
		name: 'Bachelor of Computer Engineering',
		organization: 'Duzce University',
		period: { from: new Date(2012, 8, 1), to: new Date(2017, 5, 30) },
		shortDescription: 'B.Sc. in Computer Engineering with a graduation project on GPS and gyroscope supported transport tracking; IEEE Student Branch Executive Board member.',
		slug: 'bachelor-computer-engineering',
		subjects: ['C', 'Java', 'Data Structures', 'Algorithms', 'Microcontrollers', 'Project Management', 'IEEE Student Branch']
	}
];

export const title = 'Education';