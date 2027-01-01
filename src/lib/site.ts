export const github = 'https://github.com/NeroSannn-cmd';
export const linkedin = 'https://www.linkedin.com/in/ashish-pandey-rp/';
export const cv = '/Ash-CV.pdf';

/** One entry per write-up in src/pages/projects/, in the order the home page shows them. README.md says how to add one. */
export const projects: { href: string; name: string; line: string; kind: string; repo?: string }[] = [
  {
    href: '/projects/verdict/',
    name: 'Verdict',
    line: 'A malware triage tool that reads a suspicious file without running it, then picks rules to catch it. In my lab, those rules caught 30 of 44 attack tests.',
    kind: 'Personal project, with a 52-second video and the code',
    repo: `${github}/verdict-personal`,
  },
  {
    href: '/projects/triage-agents/',
    name: 'AI triage agents',
    line: 'Two agents I built at Univers to do the first pass on phishing and endpoint alerts. The analyst always decides.',
    kind: 'Built during my internship',
  },
];
