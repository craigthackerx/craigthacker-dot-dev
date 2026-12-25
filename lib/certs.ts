// The certifications in the panel that the "Certs" button opens. Each one links to its own
// badge page, where anyone can check it.

export interface Cert {
    name: string;
    issuer: string;
    // The badge picture in public/certs
    image: string;
    href: string;
    // The day it runs out, as the badge page has it
    expires: string;
}

export const credly = 'https://www.credly.com/users/craig-thacker';
export const learn = 'https://learn.microsoft.com/en-gb/users/craig-thacker/';

export const certs: Cert[] = [
    {
        name: 'HashiCorp Certified: Terraform Authoring and Operations Advanced',
        issuer: 'IBM Professional Certification',
        image: '/certs/terraform-advanced.webp',
        href: 'https://www.credly.com/badges/e35683e1-e688-48b8-b7e2-63476c14bb25/public_url',
        expires: '2028-08-02',
    },
    {
        name: 'Microsoft Certified: Security Operations Analyst Associate',
        issuer: 'Microsoft',
        image: '/certs/microsoft-associate.webp',
        href: 'https://learn.microsoft.com/en-gb/users/craig-thacker/credentials/f7ffeb94572745a8',
        expires: '2027-06-14',
    },
    {
        name: 'HashiCorp Certified: Terraform Associate (003)',
        issuer: 'IBM Professional Certification',
        image: '/certs/terraform-associate.webp',
        href: 'https://www.credly.com/badges/cc723838-b98e-4c39-9990-36533dca3140/public_url',
        expires: '2028-08-02',
    },
];

// One earned in an earlier year. The badge page has the date it ran out, if it did.
export interface EarlierCert {
    name: string;
    image: string;
    href: string;
    year: number;
}

export const earlierCerts: EarlierCert[] = [
    {
        name: 'Cybersecurity Architect Expert',
        image: '/certs/microsoft-cybersecurity-architect.webp',
        href: 'https://www.credly.com/badges/a514f765-a341-4828-86b5-6f95bb4e450c/public_url',
        year: 2022,
    },
    {
        name: 'DevOps Engineer Expert',
        image: '/certs/microsoft-devops-engineer.webp',
        href: 'https://www.credly.com/badges/58f53522-4a75-46f5-8b86-7ab04d8c18a5/public_url',
        year: 2021,
    },
    {
        name: 'Azure Solutions Architect Expert',
        image: '/certs/microsoft-solutions-architect.webp',
        href: 'https://www.credly.com/badges/330ff189-644d-4ab8-b1aa-01d776c749a6/public_url',
        year: 2021,
    },
    {
        name: 'Azure Security Engineer Associate',
        image: '/certs/microsoft-security-engineer.webp',
        href: 'https://www.credly.com/badges/f0096cc1-5c8b-4ecf-9a18-7f3199457a27/public_url',
        year: 2021,
    },
    {
        name: 'Azure Administrator Associate',
        image: '/certs/microsoft-administrator.webp',
        href: 'https://www.credly.com/badges/f4fcc1b3-1da7-43f5-9cc3-f590aae21dcc/public_url',
        year: 2021,
    },
    {
        name: 'Azure Developer Associate',
        image: '/certs/microsoft-developer.webp',
        href: 'https://www.credly.com/badges/2c91a989-9085-4ca1-8b64-a908dac71ce8/public_url',
        year: 2021,
    },
    {
        name: 'Azure Network Engineer Associate',
        image: '/certs/microsoft-network-engineer.webp',
        href: 'https://www.credly.com/badges/c740c9db-ba84-415e-99c7-a79c77dc739d/public_url',
        year: 2021,
    },
    {
        name: 'Windows Server Hybrid Administrator Associate',
        image: '/certs/microsoft-windows-server-hybrid.webp',
        href: 'https://www.credly.com/badges/9088fd82-ee87-47d7-b63e-b1af37025bc8/public_url',
        year: 2022,
    },
    {
        name: 'Azure Virtual Desktop Specialty',
        image: '/certs/microsoft-virtual-desktop.webp',
        href: 'https://www.credly.com/badges/e30b993d-e336-429f-b1cc-6c0c505872cc/public_url',
        year: 2022,
    },
    {
        name: 'AWS Certified Cloud Practitioner',
        image: '/certs/aws-cloud-practitioner.webp',
        href: 'https://www.credly.com/badges/67cd462c-42a8-495c-aeb5-8a30a8c71b25/public_url',
        year: 2021,
    },
    {
        name: 'Certified SAFe 5 Practitioner',
        image: '/certs/safe-5-practitioner.webp',
        href: 'https://www.credly.com/badges/19882771-1912-4998-a591-c4562672dc7d/public_url',
        year: 2023,
    },
];

// The ones still in date on a given day. The site is built every morning, so one that runs out
// leaves the page by itself.
export function inDate(list: Cert[], today: string): Cert[] {
    return list.filter((cert) => cert.expires >= today);
}
