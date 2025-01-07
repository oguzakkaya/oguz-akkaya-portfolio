import { Platform } from '$lib/types';
import { getSkills } from './skills';

export const title = 'Home';

export const name = 'Oguz';

export const lastName = 'Akkaya';

export const description =
	'Full Stack Developer and Technology Coordinator with expertise in scalable web applications, cross-functional team leadership, and simplifying complex challenges to deliver impactful, user-centered digital solutions.';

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
		link: 'info@oguzakkaya.com'
	}
];

export const skills = getSkills('csharp', 'java', 'aspnetcore', 'springboot', 'reactjs', 'vuejs', 'ts', 'sass', 'mssql', 'oraclesql', 'postgresql', 'mongodb', 'redis', 'aws', 'azure', 'docker', 'kubernetes');
