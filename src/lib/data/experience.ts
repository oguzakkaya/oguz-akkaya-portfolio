import Assets from './assets';
import { getSkills } from './skills';
import { ContractType, type Experience } from '../types';

export const items: Array<Experience> = [
	{
		slug: 'global-head-of-development',
		company: 'NMQ Digital',
		description:
			'Heading software development globally at NMQ Digital, with responsibility for the engineering teams delivering enterprise web and digital experience solutions for US and European clients.\n\n- Set technical direction and engineering standards across .NET, Java, React/Vue, Drupal/Acquia, and Crownpeak projects.\n- Oversee delivery planning, capacity, and release governance across development teams, working with product, QA, design, operations, and client stakeholders.\n- Support the growth of team leads and developers through mentoring, feedback, and clear performance objectives.\n- Guide the adoption of AI and automation in day-to-day engineering work.',
		contract: ContractType.FullTime,
		type: 'Engineering Leadership',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2026, 11, 11) },
		skills: getSkills(
			'team-leadership',
			'delivery-planning',
			'release-governance',
			'stakeholder-management',
			'azure-devops',
			'aws'
		),
		name: 'Global Head of Development',
		color: 'red',
		links: [],
		logo: Assets.NMQ,
		shortDescription:
			'Heading software development globally at NMQ Digital, overseeing technical direction, engineering standards, delivery, and the growth of development teams.'
	},
	{
		slug: 'software-development-team-lead',
		company: 'NMQ Digital',
		description:
			'Led distributed full-stack engineering teams delivering enterprise web and digital experience solutions for US and European clients across .NET, Java, React/Vue, Drupal/Acquia, and Crownpeak ecosystems.\n\n- Owned delivery planning, project estimation, resource allocation, technical direction, release readiness, risk escalation, and cross-functional coordination with product, QA, design, operations, and client stakeholders.\n- Coached developers through regular feedback, performance objectives, mentoring, code reviews, deployment knowledge transfer, and structured improvement plans.\n- Introduced repeatable release controls, deployment checklists, peer approvals, and incident follow-up practices to reduce production risk and dependency on individual team members.\n- Led internal engineering operations products including ChronoSync, Chronosight, and Chronoscope, integrating Azure DevOps and time/allocation data to improve delivery visibility, capacity planning, and operational decision-making.\n- Drove practical AI and automation adoption using GitHub Copilot, ChatGPT, n8n, and Power Automate, while translating technical findings into clear client-facing plans, root-cause analyses, and preventative actions.\n\n**Selected clients/projects:** JAMS, Crown Castle, Affinity Federal Credit Union, Broadridge, Zoetis, Lineage, OfficeHub',
		contract: ContractType.FullTime,
		type: 'Engineering Leadership',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2025, 1, 1), to: new Date(2026, 11, 10) },
		skills: getSkills('drupal', 'crownpeak', 'reactjs', 'vuejs', 'aspnetcore', 'java', 'azure-devops', 'aws'),
		name: 'Software Development Team Lead',
		color: 'purple',
		links: [],
		logo: Assets.NMQ,
		shortDescription:
			'Led distributed full-stack teams delivering enterprise web and DXP solutions, owning delivery planning, release governance, mentoring, and client communication.'
	},
	{
		slug: 'principal-software-developer',
		company: 'NMQ Digital',
		description:
			'Led delivery of scalable CMS and full-stack solutions, aligning frontend and backend teams and improving deployment efficiency by up to 30% through workflow and release-process optimization.\n\n- Architected and implemented reusable components, API integrations, enterprise search, secure forms, analytics, and cloud-based services across high-traffic client platforms.\n- Contributed to the delivery and evolution of a Drupal/Acquia platform with approximately 125 reusable components, supporting complex content and integration requirements.\n- Provided technical estimates, solution recommendations, code reviews, and production support while collaborating directly with global client and partner teams.\n\n**Selected clients/projects:** JAMS, Broadridge, Shimano, Crown Castle, Zoetis, Affinity Federal Credit Union',
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2024, 0, 1), to: new Date(2025, 0, 31) },
		skills: getSkills('drupal', 'solr', 'reactjs', 'typescript', 'aspnetcore', 'aws', 'azure-devops'),
		name: 'Principal Software Developer',
		color: 'blue',
		links: [],
		logo: Assets.NMQ,
		shortDescription:
			'Led delivery of scalable CMS and full-stack solutions, improving deployment efficiency by up to 30% and evolving a Drupal/Acquia platform with ~125 reusable components.'
	},
	{
		slug: 'expert-software-developer',
		company: 'NMQ Digital',
		description:
			'Designed and developed scalable web applications using Next.js, Vue.js, .NET, and API-driven architectures for international clients.\n\n- Led architecture and implementation of advanced features, collaborating with cross-functional teams to improve user experience, maintainability, and client satisfaction.\n- Completed an international assignment in Portland, Oregon, working directly with US stakeholders and delivery teams.\n- Supported CI/CD, CMS integrations, technical discovery, estimation, and production troubleshooting across multiple concurrent projects.\n\n**Selected clients/projects:** JAMS, Shimano, Crown Castle, Zoetis, Affinity Federal Credit Union',
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey / Portland, Oregon, USA',
		period: { from: new Date(2021, 2, 1), to: new Date(2023, 11, 31) },
		skills: getSkills('nextjs', 'vuejs', 'aspnetcore', 'typescript', 'crownpeak', 'contentful'),
		name: 'Expert Software Developer',
		color: 'cyan',
		links: [],
		logo: Assets.NMQ,
		shortDescription:
			'Built scalable web applications with Next.js, Vue.js, and .NET for international clients, including an on-site assignment in Portland, Oregon.'
	},
	{
		slug: 'senior-software-developer',
		company: 'NMQ Digital',
		description:
			'Delivered CMS integration solutions using .NET and React, improving platform adaptability, performance, and consistency across complex digital environments.\n\n- Developed reusable frontend and backend capabilities, integrated third-party services, and supported technical decisions across client implementations.\n- Worked closely with product, design, QA, and client teams to translate business requirements into maintainable technical solutions.\n\n**Selected clients/projects:** Crown Castle, Affinity Federal Credit Union',
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2019, 7, 1), to: new Date(2021, 2, 1) },
		skills: getSkills('aspnetcore', 'reactjs', 'csharp', 'mssql', 'crownpeak'),
		name: 'Senior Software Developer',
		color: 'green',
		links: [],
		logo: Assets.NMQ,
		shortDescription:
			'Delivered CMS integration solutions with .NET and React, improving platform adaptability, performance, and consistency across complex digital environments.'
	},
	{
		slug: 'junior-software-developer-bilin',
		company: 'Bilin Software',
		description:
			'Developed and maintained frontend solutions using HTML5, JavaScript, jQuery, and AngularJS, and backend functionality using ASP.NET and T-SQL.\n\n- Improved query response time by 15% through database and application performance optimization.\n- Created operational and stakeholder reports using Microsoft RDLC.',
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Istanbul, Turkey',
		period: { from: new Date(2018, 1, 1), to: new Date(2019, 7, 31) },
		skills: getSkills('javascript', 'aspnetcore', 'mssql', 'csharp'),
		name: 'Junior Software Developer',
		color: 'orange',
		links: [],
		logo: Assets.Bilin,
		shortDescription:
			'Built frontend solutions with HTML5, JavaScript, and AngularJS and backend functionality with ASP.NET and T-SQL, improving query response time by 15%.'
	},
	{
		slug: 'junior-software-developer-fewwer',
		company: 'Fewwer Internet Services',
		description:
			'Developed a location-based social sharing platform using Java, Spring Framework, JSON, MySQL, and React Native.\n\n- Built backend services and collaborated on mobile application development, improving reliability and user interaction.',
		contract: ContractType.FullTime,
		type: 'Software Development',
		location: 'Duzce Teknopark, Turkey',
		period: { from: new Date(2017, 3, 1), to: new Date(2018, 1, 1) },
		skills: getSkills('java', 'springboot', 'mysql', 'react-native'),
		name: 'Junior Software Developer',
		color: 'yellow',
		links: [],
		logo: Assets.Fewer,
		shortDescription:
			'Developed a location-based social sharing platform using Java, Spring, MySQL, and React Native, improving reliability and user interaction.'
	}
];

export const title = 'Experience';
