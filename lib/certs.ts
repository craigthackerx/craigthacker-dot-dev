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

// The ones still in date on a given day. The site is built every morning, so one that runs out
// leaves the page by itself.
export function inDate(list: Cert[], today: string): Cert[] {
    return list.filter((cert) => cert.expires >= today);
}
