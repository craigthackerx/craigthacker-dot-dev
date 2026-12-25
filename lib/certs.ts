// The certifications in the panel that "See my certs" opens. The names and dates come from
// Craig's Microsoft Learn transcript and Credly. Microsoft keeps renewals on Learn only, so the
// dates Credly has for its certifications are out of date.

// The panel's sections, hardest first
export const levels = {
    expert: 'Expert and advanced',
    associate: 'Associate and specialty',
    fundamentals: 'Fundamentals',
};

// How hard Craig found it out of 10, and what he made of it: his score and his opinion only
export interface Verdict {
    score?: number;
    thoughts?: string;
}

export interface Cert extends Verdict {
    name: string;
    level: keyof typeof levels;
    issuer: string;
    // The badge picture in public/certs
    image: string;
    // The certificate or badge itself, where anyone can check it
    href: string;
    // The day it runs out. Change it after a renewal. Left out when it never does.
    expires?: string;
}

// One that is dated by the year it was earned
export interface Earned extends Verdict {
    name: string;
    image: string;
    href: string;
    year: number;
}

export const credly = 'https://www.credly.com/users/craig-thacker';
export const learn = 'https://learn.microsoft.com/en-gb/users/craig-thacker/';

// Hardest first within each level, by Craig's score
export const certs: Cert[] = [
    {
        name: 'Terraform Authoring and Operations Advanced',
        level: 'expert',
        issuer: 'HashiCorp',
        image: '/certs/terraform-advanced.webp',
        href: 'https://www.credly.com/badges/e35683e1-e688-48b8-b7e2-63476c14bb25/public_url',
        expires: '2028-08-02',
        score: 9,
        thoughts: `I passed the Azure version of this in beta, when it was still called Terraform Authoring and Operations Professional, and gave HashiCorp lots of feedback on it. You write real Terraform in a real test environment, with a lot of demands to meet. You genuinely need some years of production Terraform if you want to stand a chance.`,
    },
    {
        name: 'Azure Solutions Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/b3833409a207659b',
        expires: '2027-10-05',
        score: 8,
        thoughts: `I sat the older pair of exams for this, AZ-303 and AZ-304. The 303 was quite challenging, the 304 was easier and more about what is and isn't possible in Azure. They've since been rolled into one, AZ-305, which makes a lot of sense.`,
    },
    {
        name: 'DevOps Engineer Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/fe4b8512332df4c',
        expires: '2027-09-02',
        score: 8,
        thoughts: `3 weeks of studying 3 hours a day, and I was already doing DevOps for a living. It could do with being less "Microsofty", with some Terraform or Python questions instead of the .NET ones I got, but still a good one to go for.`,
    },
    {
        name: 'Cybersecurity Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/19c350dbe396db70',
        expires: '2027-10-24',
        score: 6,
        thoughts: `Not that hard. The questions were similar to the other architect one, with a security focus. I felt the older AZ-500 was harder by some margin, since it has more technical questions. Still a good one to do, as you learn how to build XDR, Sentinel and Azure security stacks for the longer term, not just "turn it on".`,
    },
    {
        name: 'Agentic AI Business Solutions Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/eafe8d4f7117caed',
        expires: '2027-06-24',
        score: 4,
        thoughts: `Similar to my other architect ones, but the technology is so new that most of the advanced stuff was left out. Paired with the AI developer one, it's a good mix of theory and practical. I think an architect at expert level should be able to answer the technical code questions as well as the business ones, so it let me down on the code front. Again though, good for that longer term planning view.`,
    },
    {
        name: 'Security Operations Analyst Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/f7ffeb94572745a8',
        expires: '2027-06-14',
        score: 9,
        thoughts: `Extremely hard, and way, way too broad. Security Copilot, Purview, Defender, Azure... I really struggled preparing for it, and I disagree that it's SOC analyst level, as it's really advanced in my opinion. Really good to have though, better than some of the expert ones, as you can't just fluff your way through that many topics.`,
    },
    {
        name: 'Azure AI Apps and Agents Developer Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/bf2cd1ae77fc15e5',
        expires: '2027-06-24',
        score: 8,
        thoughts: `Much happier with this one than the AB-100, though I appreciate they're on different paths. New technology, code questions, and you MUST know your Azure AI and some MLOps to get by.`,
    },
    {
        name: 'Azure Administrator Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/41d46978ac96ee95',
        expires: '2027-04-06',
        score: 7,
        thoughts: `If you're saying "I have the 104, it was easy!", sure, I get it. But the jump up from Fundamentals is astronomical, the biggest gap of the lot. You need to know so much more about the platform to have a chance of passing. It's also the best one to have for any Azure engineer.`,
    },
    {
        name: 'Windows Server Administrator Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/c6b51820b834d67f',
        expires: '2027-07-27',
        score: 7,
        thoughts: `Pretty hard. You must know your Windows admin as a minimum, then Azure Arc and Azure on top. I'm annoyed both exams have been retired and replaced with AZ-802, since I don't think the content has changed.`,
    },
    {
        name: 'Azure Security Engineer Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/d6fb0ebc8b6f9232',
        expires: '2027-11-03',
        score: 7,
        thoughts: `Tough, and not one for an Azure admin or platform engineer just because they know Azure. You must know security to do it. I'm annoyed it's been retired. SC-500 is the new one.`,
    },
    {
        name: 'Azure Virtual Desktop Specialty',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-specialty.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/2e741f4d7b24963',
        expires: '2028-03-01',
        score: 6,
        thoughts: `Not really that hard, but you need to know a lot about one thing. It didn't prepare me for any of the problems I came across at work, mind you.`,
    },
    {
        name: 'Terraform Associate (003)',
        level: 'associate',
        issuer: 'HashiCorp',
        image: '/certs/terraform-associate.webp',
        href: 'https://www.credly.com/badges/cc723838-b98e-4c39-9990-36533dca3140/public_url',
        expires: '2028-08-02',
        score: 5,
        thoughts: `Not easy, not hard, somewhere in the middle. You need to know some very specific things about the product.`,
    },
    {
        name: 'Azure Fundamentals',
        level: 'fundamentals',
        issuer: 'Microsoft',
        image: '/certs/microsoft-fundamentals.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/319b9955a6f45917',
        score: 1,
        thoughts: `It's a fundamentals exam, so of course it's meant to be easy. A month or two of real Azure experience should do it.`,
    },
];

// One take for the four of them, and no score
export const appliedSkillsThoughts =
    "They're all about the same difficulty, so I wouldn't score them. Do the studying and you'll be fine.";

// Microsoft Applied Skills: a lab, marked on what was built. They do not run out.
export const appliedSkills: Earned[] = [
    {
        name: 'Defend against cyberthreats with Microsoft Defender XDR',
        image: '/certs/microsoft-applied-skills.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/1da055b2a535635d',
        year: 2026,
    },
    {
        name: 'Configure SIEM security operations using Microsoft Sentinel',
        image: '/certs/microsoft-applied-skills.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/6251ac41f6b9b909',
        year: 2023,
    },
    {
        name: 'Configure secure access to your workloads using Azure networking',
        image: '/certs/microsoft-applied-skills.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/9de64702c6f551b6',
        year: 2023,
    },
    {
        name: 'Secure storage for Azure Files and Azure Blob Storage',
        image: '/certs/microsoft-applied-skills.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/8ea299a5237cb2a3',
        year: 2023,
    },
];

export const expiredCerts: Earned[] = [
    {
        name: 'Azure Developer Associate',
        image: '/certs/microsoft-developer.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/a1a18c3a48aa0f58',
        year: 2021,
        score: 7,
        thoughts: `I studied for this on and off for a year before I had the guts to sit it. All the material was in C#, which makes sense, it is Microsoft Java after all. Another one I'm annoyed has been retired.`,
    },
    {
        name: 'Azure Network Engineer Associate',
        image: '/certs/microsoft-network-engineer.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/fca0f40c324bc6d0',
        year: 2021,
        score: 4,
        thoughts: `I accidentally let this one expire by being lazy. I studied networking at university, so the routing side wasn't new to me. You've got to know more than Azure networking to pass, so study your Cisco first, then learn Azure's weirdness.`,
    },
    {
        name: 'AWS Certified Cloud Practitioner',
        image: '/certs/aws-cloud-practitioner.webp',
        href: 'https://www.credly.com/badges/67cd462c-42a8-495c-aeb5-8a30a8c71b25/public_url',
        year: 2021,
        score: 2,
        thoughts: `Quite an easy one, about 2 days of study. I've done more AWS since, but I still think in Azure, so it's like a Spanish speaker sitting an exam in English. You know the answer, just not what they call it over here.`,
    },
    {
        name: 'Certified SAFe 5 Practitioner',
        image: '/certs/safe-5-practitioner.webp',
        href: 'https://www.credly.com/badges/19882771-1912-4998-a591-c4562672dc7d/public_url',
        year: 2023,
        score: 1,
        thoughts: `I do like agile, and the framework is good for large orgs. But this is about as much of a certification as getting a toy with your Happy Meal.`,
    },
];

// The ones still in date on a given day. The site is built every morning, so one that runs out
// leaves the page by itself.
export function inDate(list: Cert[], today: string): Cert[] {
    return list.filter((cert) => !cert.expires || cert.expires >= today);
}
