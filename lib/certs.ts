// The certifications in the panel that "See my certs" opens. The names and dates come from
// Craig's Microsoft Learn transcript and Credly. Microsoft keeps renewals on Learn only, so the
// dates Credly has for its certifications are out of date.

// The panel's sections, hardest first
export const levels = {
    expert: 'Expert and advanced',
    associate: 'Associate and specialty',
    fundamentals: 'Fundamentals',
};

export interface Cert {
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
export interface Earned {
    name: string;
    image: string;
    href: string;
    year: number;
}

export const credly = 'https://www.credly.com/users/craig-thacker';
export const learn = 'https://learn.microsoft.com/en-gb/users/craig-thacker/';

// Hardest first within each level
export const certs: Cert[] = [
    {
        name: 'Terraform Authoring and Operations Advanced',
        level: 'expert',
        issuer: 'HashiCorp',
        image: '/certs/terraform-advanced.webp',
        href: 'https://www.credly.com/badges/e35683e1-e688-48b8-b7e2-63476c14bb25/public_url',
        expires: '2028-08-02',
    },
    {
        name: 'Cybersecurity Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/19c350dbe396db70',
        expires: '2027-10-24',
    },
    {
        name: 'Azure Solutions Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/b3833409a207659b',
        expires: '2027-10-05',
    },
    {
        name: 'DevOps Engineer Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/fe4b8512332df4c',
        expires: '2027-09-02',
    },
    {
        name: 'Agentic AI Business Solutions Architect Expert',
        level: 'expert',
        issuer: 'Microsoft',
        image: '/certs/microsoft-expert.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/eafe8d4f7117caed',
        expires: '2027-06-24',
    },
    {
        name: 'Azure Administrator Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/41d46978ac96ee95',
        expires: '2027-04-06',
    },
    {
        name: 'Windows Server Administrator Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/c6b51820b834d67f',
        expires: '2027-07-27',
    },
    {
        name: 'Azure Virtual Desktop Specialty',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-specialty.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/2e741f4d7b24963',
        expires: '2028-03-01',
    },
    {
        name: 'Security Operations Analyst Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/f7ffeb94572745a8',
        expires: '2027-06-14',
    },
    {
        name: 'Azure AI Apps and Agents Developer Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/bf2cd1ae77fc15e5',
        expires: '2027-06-24',
    },
    {
        name: 'Azure Security Engineer Associate',
        level: 'associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/d6fb0ebc8b6f9232',
        expires: '2027-11-03',
    },
    {
        name: 'Terraform Associate (003)',
        level: 'associate',
        issuer: 'HashiCorp',
        image: '/certs/terraform-associate.webp',
        href: 'https://www.credly.com/badges/cc723838-b98e-4c39-9990-36533dca3140/public_url',
        expires: '2028-08-02',
    },
    {
        name: 'Azure Fundamentals',
        level: 'fundamentals',
        issuer: 'Microsoft',
        image: '/certs/microsoft-fundamentals.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/319b9955a6f45917',
    },
];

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
    },
    {
        name: 'Azure Network Engineer Associate',
        image: '/certs/microsoft-network-engineer.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/fca0f40c324bc6d0',
        year: 2021,
    },
    {
        name: 'Certified SAFe 5 Practitioner',
        image: '/certs/safe-5-practitioner.webp',
        href: 'https://www.credly.com/badges/19882771-1912-4998-a591-c4562672dc7d/public_url',
        year: 2023,
    },
    {
        name: 'AWS Certified Cloud Practitioner',
        image: '/certs/aws-cloud-practitioner.webp',
        href: 'https://www.credly.com/badges/67cd462c-42a8-495c-aeb5-8a30a8c71b25/public_url',
        year: 2021,
    },
];

// The ones still in date on a given day. The site is built every morning, so one that runs out
// leaves the page by itself.
export function inDate(list: Cert[], today: string): Cert[] {
    return list.filter((cert) => !cert.expires || cert.expires >= today);
}
