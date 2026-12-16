import repositoryData from './repositories.json';
import resumeData from './resumes.json';
import { projectNotes } from './project-notes';

export type Repository = typeof repositoryData[number];
export type Resume = typeof resumeData[number];
export type RepositoryTree = {
  name: string;
  branch: string;
  state: 'indexed' | 'root' | 'empty' | 'unavailable';
  paths: string[];
  trimmed: boolean;
};

export const repositories = repositoryData;
export const resumes = resumeData;

export const repositoryKey = (repo: Repository) => repo.fullName.toLowerCase();
export const getRepository = (key: string) => repositories.find(repo => repositoryKey(repo) === key.toLowerCase());
export const getProjectNote = (repo: Repository) => projectNotes[repositoryKey(repo)];
export const repositoryTitle = (repo: Repository) => getProjectNote(repo)?.title ?? repo.fullName.split('/')[1];
export const repositoryPath = (repo: Repository) => `/code/${repositoryKey(repo)}`;
export const githubPath = (repo: Repository) => `https://github.com/${repo.fullName}`;
export const treePath = (repo: Repository) => `/repo-data/${repositoryKey(repo).replace('/', '@')}.json`;
export const projectResumes = (repo: Repository) => resumes.filter(resume => resume.projects.includes(repositoryKey(repo)));
export const resumeFile = (resume: Resume, extension: '.pdf' | '.tex' | '_Overleaf.zip') =>
  `/downloads/resumes/${resume.stem}${extension}`;

export const repositoryKinds = { original: 'Account repository', fork: 'Fork', team: 'External repository' };
