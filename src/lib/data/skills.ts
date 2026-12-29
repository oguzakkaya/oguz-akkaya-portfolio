import Assets from './assets';
import type { Skill, SkillCategory } from '../types';
import { omit, type StringWithAutoComplete } from '@riadh-adrani/utils';

const defineSkillCategory = <S extends string>(data: SkillCategory<S>): SkillCategory<S> => data;

const categories = [
	defineSkillCategory({ name: 'Engineering Leadership', slug: 'leadership' }),
	defineSkillCategory({ name: 'Frontend Technologies', slug: 'frontend' }),
	defineSkillCategory({ name: 'Backend Technologies', slug: 'backend' }),
	defineSkillCategory({ name: 'Programming Languages', slug: 'pro-lang' }),
	defineSkillCategory({ name: 'CMS & Digital Experience Platforms', slug: 'cms' }),
	defineSkillCategory({ name: 'Databases', slug: 'database' }),
	defineSkillCategory({ name: 'Cloud Technologies', slug: 'cloud' }),
	defineSkillCategory({ name: 'Testing & QA', slug: 'testing' }),
	defineSkillCategory({ name: 'DevOps & CI/CD', slug: 'devops' }),
	defineSkillCategory({ name: 'Markup & Style', slug: 'markup-style' }),
	defineSkillCategory({ name: 'Libraries & Frameworks', slug: 'library-framework' }),
	defineSkillCategory({ name: 'AI & Automation', slug: 'ai-automation' })
] as const;


const defineSkill = <S extends string>(
	skill: Omit<Skill<S>, 'category'> & {
		category?: StringWithAutoComplete<(typeof categories)[number]['slug']>;
	}
): Skill<S> => {
	const out: Skill<S> = omit(skill, 'category');

	if (skill.category) {
		out.category = categories.find((it) => it.slug === skill.category);
	}

	return out;
};

export const items = [
	defineSkill({
		slug: 'team-leadership',
		color: 'teal',
		description:
			'Leading distributed development teams through mentoring, regular feedback, performance objectives, code reviews, and structured improvement plans.',
		logo: Assets.TeamLeadership,
		name: 'Team Leadership & Mentoring',
		category: 'leadership'
	}),
	defineSkill({
		slug: 'delivery-planning',
		color: 'teal',
		description:
			'Planning delivery across concurrent client projects, covering estimation, resource allocation, capacity planning, and risk escalation, supported by Azure DevOps and time/allocation data.',
		logo: Assets.DeliveryPlanning,
		name: 'Delivery & Capacity Planning',
		category: 'leadership'
	}),
	defineSkill({
		slug: 'release-governance',
		color: 'teal',
		description:
			'Establishing repeatable release controls, deployment checklists, peer approvals, and incident follow-up practices that reduce production risk and dependency on individual team members.',
		logo: Assets.ReleaseGovernance,
		name: 'Release Governance',
		category: 'leadership'
	}),
	defineSkill({
		slug: 'stakeholder-management',
		color: 'teal',
		description:
			'Working directly with US and European clients and with product, QA, design, and operations teams, translating technical findings into clear plans, root-cause analyses, and preventative actions.',
		logo: Assets.StakeholderManagement,
		name: 'Client & Stakeholder Management',
		category: 'leadership'
	}),
	defineSkill({
		slug: 'csharp',
		color: 'cyan',
		description:
			'Expert in C# for developing robust, scalable, and high-performance applications. Proficient in .NET technologies, including ASP.NET Core, WPF, and Xamarin, to deliver cross-platform solutions.',
		logo: Assets.Csharp,
		name: 'C#',
		category: 'backend'
	}),
	defineSkill({
		slug: 'java',
		color: 'blue',
		description:
			'Experienced in Java for building enterprise-level applications and scalable backend services. Skilled in Spring Boot, Hibernate, and JPA for developing robust and maintainable solutions.',
		logo: Assets.Java,
		name: 'Java',
		category: 'backend'
	}),
	defineSkill({
		slug: 'reactjs',
		color: 'cyan',
		description:
			'Specialized in React.js, focusing on building dynamic, responsive, and scalable front-end applications. Expertise in component-based architecture, hooks, and state management solutions such as Redux and Context API.',
		logo: Assets.ReactJs,
		name: 'React.js',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'nextjs',
		color: 'green',
		description:
			'Experienced in Next.js for server-side rendering (SSR) and static site generation (SSG). Proven ability to develop high-performance, SEO-optimized web applications leveraging Next.js features like dynamic routing and API routes.',
		logo: Assets.NextJs,
		name: 'Next.js',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'vuejs',
		color: 'green',
		description:
			'Proficient in Vue.js, leveraging its simplicity and flexibility to build interactive and maintainable user interfaces. Skilled in Vuex for state management and Vue Router for seamless navigation.',
		logo: Assets.VueJs,
		name: 'Vue.js',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'typescript',
		color: 'blue',
		description:
			'Extensive experience with TypeScript, enhancing code quality and scalability in large projects. Expertise in integrating TypeScript into modern frontend and backend stacks for robust development.',
		logo: Assets.TypeScript,
		name: 'TypeScript',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'sass',
		color: 'pink',
		description:
			'Advanced skills in Sass/SCSS, enabling modular and reusable styles. Proficient in using features like mixins, variables, and nesting to enhance maintainability and consistency across projects.',
		logo: Assets.Sass,
		name: 'Sass',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'php',
		color: 'blue',
		description:
			'Working with PHP 8 on Symfony and API Platform based REST APIs and on enterprise Drupal platforms.',
		logo: Assets.Php,
		name: 'PHP',
		category: 'backend'
	}),
	defineSkill({
		slug: 'python',
		color: 'blue',
		description:
			'Working with Python and Flask on web tools that combine data from several APIs, deployed in Docker on AWS.',
		logo: Assets.Python,
		name: 'Python',
		category: 'backend'
	}),
	defineSkill({
		slug: 'nodejs',
		color: 'green',
		description:
			'Proficient in Node.js for developing event-driven and non-blocking backend systems. Skilled in building RESTful APIs and working with Express.js for scalable server-side applications.',
		logo: Assets.NodeJs,
		name: 'Node.js',
		category: 'backend'
	}),
	defineSkill({
		slug: 'aspnetcore',
		color: 'blue',
		description:
			'Extensive experience in ASP.NET Core for building secure, high-performance APIs and backend services. Expertise in microservices architecture and integration with frontend frameworks.',
		logo: Assets.AspNetCore,
		name: '.NET Core',
		category: 'backend'
	}),
	defineSkill({
		slug: 'springboot',
		color: 'green',
		description:
			'Proficient in Spring Boot for developing robust microservices and enterprise-level applications. Skilled in implementing RESTful APIs, database integration, and dependency injection.',
		logo: Assets.SpringBoot,
		name: 'Spring Boot',
		category: 'backend'
	}),
	defineSkill({
		slug: 'javascript',
		color: 'yellow',
		description:
			'Strong command of modern JavaScript (ES6+) across the full stack, from interactive frontend experiences to Node.js backend services. Experienced in writing clean, maintainable, and performant code.',
		logo: Assets.JavaScript,
		name: 'JavaScript',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'react-native',
		color: 'cyan',
		description:
			'Experienced in React Native for building cross-platform mobile applications. Skilled in sharing logic between web and mobile codebases and integrating native device capabilities.',
		logo: Assets.ReactJs,
		name: 'React Native',
		category: 'frontend'
	}),
	defineSkill({
		slug: 'drupal',
		color: 'blue',
		description:
			'Extensive experience delivering enterprise Drupal and Acquia Site Studio platforms, including a component library of ~125 reusable components supporting complex content and integration requirements for high-traffic client sites.',
		logo: Assets.Drupal,
		name: 'Drupal & Acquia',
		category: 'cms'
	}),
	defineSkill({
		slug: 'crownpeak',
		color: 'purple',
		description:
			'Extensive expertise in Crownpeak, delivering advanced CMS solutions and seamless content management workflows. Skilled in integrating Crownpeak with modern web technologies for optimized user experiences.',
		logo: Assets.Crownpeak,
		name: 'Crownpeak',
		category: 'cms'
	}),
	defineSkill({
		slug: 'contentful',
		color: 'orange',
		description:
			'Experienced in Contentful, leveraging its headless CMS capabilities to deliver scalable, API-driven content solutions. Proven ability to integrate Contentful with modern frontend and backend stacks.',
		logo: Assets.Contentful,
		name: 'Contentful',
		category: 'cms'
	}),
	defineSkill({
		slug: 'optimizely',
		color: 'purple',
		description:
			'Proficient in Optimizely, focusing on creating personalized digital experiences and managing complex content workflows. Skilled in integrating Optimizely with enterprise solutions to deliver impactful results.',
		logo: Assets.Optimizely,
		name: 'Optimizely',
		category: 'cms'
	}),
	defineSkill({
		slug: 'mssql',
		color: 'blue',
		description:
			'Expert in Microsoft SQL Server for enterprise database management. Proficient in T-SQL, stored procedures, and optimizing database performance for large-scale applications.',
		logo: Assets.MSSQL,
		name: 'MS SQL Server',
		category: 'database'
	}),
	defineSkill({
		slug: 'oraclesql',
		color: 'red',
		description:
			'Experienced in Oracle Database management and PL/SQL development. Skilled in designing and optimizing complex database solutions for enterprise-level applications.',
		logo: Assets.Oracle,
		name: 'Oracle Database',
		category: 'database'
	}),
	defineSkill({
		slug: 'postgresql',
		color: 'blue',
		description:
			'Proficient in PostgreSQL for managing relational databases. Expertise in writing complex SQL queries, optimizing database performance, and implementing robust data models.',
		logo: Assets.PostgreSQL,
		name: 'PostgreSQL',
		category: 'database'
	}),
	defineSkill({
		slug: 'mongodb',
		color: 'green',
		description:
			'Experienced in MongoDB for developing NoSQL solutions. Skilled in designing schema-less databases and implementing efficient data retrieval for high-performance applications.',
		logo: Assets.MongoDB,
		name: 'MongoDB',
		category: 'database'
	}),
	defineSkill({
		slug: 'mysql',
		color: 'orange',
		description:
			'Experienced in MySQL for relational data modeling, query optimization, and powering backend services across web and mobile platforms.',
		logo: Assets.MySQL,
		name: 'MySQL',
		category: 'database'
	}),
	defineSkill({
		slug: 'redis',
		color: 'red',
		description:
			'Proficient in Redis for caching and in-memory data storage. Skilled in improving application performance and scalability through optimized caching strategies.',
		logo: Assets.Redis,
		name: 'Redis',
		category: 'database'
	}),
	defineSkill({
		slug: 'solr',
		color: 'orange',
		description:
			'Experienced in Apache Solr for enterprise search implementations, including indexing strategies, faceted search, and relevance tuning on high-traffic content platforms.',
		logo: Assets.Solr,
		name: 'Apache Solr',
		category: 'database'
	}),
	defineSkill({
		slug: 'aws',
		color: 'orange',
		description:
			'Extensive experience with AWS for cloud-based solutions, including EC2, S3, and Lambda. Skilled in deploying scalable and secure applications using AWS services.',
		logo: Assets.AWS,
		name: 'AWS',
		category: 'cloud'
	}),
	defineSkill({
		slug: 'azure',
		color: 'blue',
		description:
			'Proficient in Azure for building and managing cloud-based solutions. Experienced in utilizing Azure services like App Services, Azure Functions, and DevOps pipelines.',
		logo: Assets.Azure,
		name: 'Azure',
		category: 'cloud'
	}),
	defineSkill({
		slug: 'docker',
		color: 'cyan',
		description:
			'Advanced knowledge of Docker for containerizing applications. Skilled in creating efficient development workflows and ensuring consistency across environments.',
		logo: Assets.Docker,
		name: 'Docker',
		category: 'cloud'
	}),
	defineSkill({
		slug: 'kubernetes',
		color: 'blue',
		description:
			'Proficient in Kubernetes for container orchestration. Experienced in deploying, scaling, and managing distributed applications in production environments.',
		logo: Assets.Kubernetes,
		name: 'Kubernetes',
		category: 'cloud'
	}),
	defineSkill({
		slug: 'jest',
		color: 'yellow',
		description:
			'Experienced in Jest for unit and integration testing of JavaScript applications. Skilled in writing robust test cases to ensure code reliability and quality.',
		logo: Assets.Jest,
		name: 'Jest',
		category: 'testing'
	}),
	defineSkill({
		slug: 'cypress',
		color: 'green',
		description:
			'Proficient in Cypress for end-to-end testing of web applications. Experienced in automating complex user workflows to validate functionality and performance.',
		logo: Assets.Cypress,
		name: 'Cypress',
		category: 'testing'
	}),
	defineSkill({
		slug: 'playwright',
		color: 'green',
		description:
			'Experienced in Playwright for reliable end-to-end and cross-browser test automation, integrating automated suites into CI/CD pipelines to protect release quality.',
		logo: Assets.Playwright,
		name: 'Playwright',
		category: 'testing'
	}),
	defineSkill({
		slug: 'k6',
		color: 'purple',
		description:
			'Skilled in k6 for load and performance testing, validating scalability and response times of APIs and web platforms before production releases.',
		logo: Assets.K6,
		name: 'k6',
		category: 'testing'
	}),
	defineSkill({
		slug: 'azure-devops',
		color: 'blue',
		description:
			'Extensive experience with Azure DevOps for backlog management, CI/CD pipelines, release governance, and delivery reporting. Built internal tooling on top of Azure DevOps data to improve capacity planning and delivery visibility.',
		logo: Assets.AzureDevOps,
		name: 'Azure DevOps',
		category: 'devops'
	}),
	defineSkill({
		slug: 'github-actions',
		color: 'black',
		description:
			'Advanced expertise in GitHub Actions for CI/CD workflows. Skilled in automating builds, tests, and deployments to ensure efficient and reliable delivery pipelines.',
		logo: Assets.GitHubActions,
		name: 'GitHub Actions',
		category: 'devops'
	}),
	defineSkill({
		slug: 'gitlab-ci-cd',
		color: 'orange',
		description:
			'Proficient in GitLab CI/CD for managing continuous integration and deployment pipelines. Experienced in optimizing workflows to reduce deployment times and enhance collaboration.',
		logo: Assets.GitLabCICD,
		name: 'GitLab CI/CD',
		category: 'devops'
	}),
	defineSkill({
		slug: 'github-copilot',
		color: 'purple',
		description:
			'Using GitHub Copilot in day-to-day development and driving its practical adoption across development teams.',
		logo: Assets.GitHubCopilot,
		name: 'GitHub Copilot',
		category: 'ai-automation'
	}),
	defineSkill({
		slug: 'chatgpt',
		color: 'green',
		description:
			'Using ChatGPT to support technical research, analysis, and documentation, and driving its practical adoption across development teams.',
		logo: Assets.ChatGPT,
		name: 'ChatGPT',
		category: 'ai-automation'
	}),
	defineSkill({
		slug: 'claude-code',
		color: 'orange',
		description:
			'Using Claude Code for agentic software development, including code changes, investigation, and automation of routine engineering work.',
		logo: Assets.ClaudeCode,
		name: 'Claude Code',
		category: 'ai-automation'
	}),
	defineSkill({
		slug: 'n8n',
		color: 'red',
		description:
			'Using n8n to automate workflows and connect engineering and operations tools.',
		logo: Assets.N8n,
		name: 'n8n',
		category: 'ai-automation'
	}),
	defineSkill({
		slug: 'power-automate',
		color: 'blue',
		description:
			'Using Microsoft Power Automate to automate business and delivery processes.',
		logo: Assets.PowerAutomate,
		name: 'Power Automate',
		category: 'ai-automation'
	})
] as const;

export const title = 'Skills';

export const getSkills = (
	...slugs: Array<StringWithAutoComplete<(typeof items)[number]['slug']>>
): Array<Skill> => items.filter((it) => slugs.includes(it.slug));

export const groupByCategory = (
	query: string
): Array<{ category: SkillCategory; items: Array<Skill> }> => {
	const out: ReturnType<typeof groupByCategory> = [];

	const others: Array<Skill> = [];

	items.forEach((item) => {
		if (query.trim() && !item.name.toLowerCase().includes(query.trim().toLowerCase())) return;

		// push to others if item does not have a category
		if (!item.category) {
			others.push(item);
			return;
		}

		// check if category exists
		let category = out.find((it) => it.category.slug === item.category?.slug);

		if (!category) {
			category = { items: [], category: item.category };

			out.push(category);
		}

		category.items.push(item);
	});

	if (others.length !== 0) {
		out.push({ category: { name: 'Others', slug: 'others' }, items: others });
	}

	return out;
};
