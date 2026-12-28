import { Platform } from '$lib/types';
import { getSkills } from './skills';

export const title = 'Home';

export const name = 'Oguz';

export const lastName = 'Akkaya';

export const description =
	'Global Head of Development at NMQ Digital and Full Stack Software Engineer with 9+ years of experience delivering enterprise web applications, CMS/DXP platforms, cloud integrations, and engineering automation for international clients. Experienced in leading distributed teams, technical delivery, mentoring, and client communication, with a strong hands-on background in .NET, Java, JavaScript/TypeScript, modern frontend frameworks, AWS, and Azure DevOps.';

export const links: Array<{ platform: Platform; link: string }> = [
	{
		platform: Platform.Linkedin,
		link: 'https://www.linkedin.com/in/oguz-akkaya/'
	},
	{
		platform: Platform.GitHub,
		link: 'https://github.com/oguzakkaya'
	},
	{
		platform: Platform.Email,
		link: 'oguzakkaya@yahoo.com'
	}
];

export const skills = getSkills('csharp', 'java', 'javascript', 'typescript', 'aspnetcore', 'springboot', 'reactjs', 'vuejs', 'nextjs', 'drupal', 'crownpeak', 'mssql', 'mysql', 'postgresql', 'mongodb', 'redis', 'solr', 'aws', 'azure', 'azure-devops', 'docker', 'kubernetes', 'playwright', 'k6');
