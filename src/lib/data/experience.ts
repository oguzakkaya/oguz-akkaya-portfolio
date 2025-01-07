import Assets from './assets';
import { getSkills } from './skills';
import { ContractType, type Experience } from '../types';

export const items: Array<Experience> = [
	{
		slug: 'development-tech-coordinator',
		company: 'NMQ Digital',
		description:
			"Led cross-functional global teams to deliver seamless CMS solutions, enabling optimized workflows and achieving a 30% reduction in deployment times. Directed strategic initiatives focusing on enhancing client satisfaction through tailored digital solutions.",
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2024, 0, 1) },
		skills: getSkills('cms', 'reactjs', 'typescript', 'java', 'csharp', 'devops'),
		name: 'Development Technology Coordinator',
		color: 'purple',
		links: [],
		logo: Assets.NMQ,
		shortDescription: 'Spearheaded global teams to implement advanced CMS solutions, achieving measurable results in efficiency and client satisfaction.'
	},
	{
		slug: 'senior-software-developer',
		company: 'NMQ Digital',
		description:
			"Designed and developed scalable web applications using cutting-edge technologies. Enhanced user engagement and system efficiency through innovative solutions and collaborative development processes.",
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2021, 2, 1), to: new Date(2024, 0, 1) },
		skills: getSkills('reactjs', 'nextjs', 'vuejs', 'typescript', 'nodejs', 'aspnetcore'),
		name: 'Senior Software Developer',
		color: 'blue',
		links: [],
		logo: Assets.NMQ,
		shortDescription: 'Delivered innovative web applications, improving engagement and system performance through state-of-the-art technologies.'
	},
	{
		slug: 'expert-software-developer',
		company: 'NMQ Digital (Portland, USA)',
		description:
			"Specialized in CMS integration projects for high-profile clients. Improved digital experiences by streamlining content workflows and enhancing system adaptability and performance.",
		contract: ContractType.Contract,
		type: 'Software Development',
		location: 'Portland, Oregon, USA',
		period: { from: new Date(2022, 3, 1), to: new Date(2022, 6, 31) },
		skills: getSkills('cms', 'reactjs', 'typescript', 'nodejs'),
		name: 'Expert Software Developer',
		color: 'cyan',
		links: [],
		logo: Assets.NMQ,
		shortDescription: 'Enhanced digital transformation efforts by leading CMS integrations for high-profile enterprises.'
	},
	{
		slug: 'software-development-assistant-specialist',
		company: 'Bilin Yazilim',
		description:
			"Contributed to both frontend and backend development, optimizing performance and delivering data-driven insights. Successfully enhanced system reliability and efficiency through strategic development approaches.",
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2018, 1, 1), to: new Date(2019, 7, 31) },
		skills: getSkills('css', 'html', 'javascript', 'aspnetcore', 'sql'),
		name: 'Software Development Assistant Specialist',
		color: 'green',
		links: [],
		logo: Assets.Bilin,
		shortDescription: 'Played a pivotal role in enhancing system reliability and performance through efficient development strategies.'
	},
	{
		slug: 'software-developer',
		company: 'Fewer',
		description:
			"Developed a location-based social sharing platform, improving backend reliability and enhancing user interaction. Played a key role in ensuring seamless integration and functionality of the system.",
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Duzce, Turkey',
		period: { from: new Date(2017, 3, 1), to: new Date(2018, 0, 31) },
		skills: getSkills('springboot', 'java', 'react-native', 'mysql'),
		name: 'Software Developer',
		color: 'orange',
		links: [],
		logo: Assets.Fewer,
		shortDescription: 'Significantly improved system functionality and user interaction through innovative backend and integration solutions.'
	},
	{
		slug: 'software-intern',
		company: 'TEİAŞ',
		description:
			"Assisted in developing prototypes and contributed to system architecture for an information system project. Gained valuable experience in system design and implementation.",
		contract: ContractType.Internship,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2016, 7, 1), to: new Date(2016, 8, 31) },
		skills: getSkills('csharp', 'tsql', 'html', 'css'),
		name: 'Software Intern',
		color: 'yellow',
		links: [],
		logo: Assets.Teias,
		shortDescription: 'Gained hands-on experience in system prototyping and architecture during a comprehensive internship.'
	}
];

export const title = 'Experience';
