import tesdaCertificate from '../assets/certificates/tesda-css-nc-ii.png'
import cloudIotCertificate from '../assets/certificates/cloud-iot-cybersecurity.png'
import cybersecurityEssentialsCertificate from '../assets/certificates/cybersecurity-essentials.png'

export const credentials = [
  {
    id: 'tesda-css-nc-ii',
    kind: 'National Certificate II',
    title: 'Computer Systems Servicing',
    issuer: 'Technical Education and Skills Development Authority (TESDA)',
    issued: 'June 2, 2024',
    validity: 'Valid through June 1, 2029',
    icon: 'award',
    accent: 'credential-blue',
    image: tesdaCertificate,
  },
  {
    id: 'cloud-iot-cybersecurity-webinar',
    kind: 'Certificate of Participation',
    title: 'Cloud IoT Cybersecurity — Protecting the Data in Connected System',
    issuer: 'Ethel Programming Computer Programming Services',
    issued: 'September 22, 2026',
    details: '1-hour online webinar · Google Meet',
    icon: 'shield',
    accent: 'credential-violet',
    image: cloudIotCertificate,
  },
  {
    id: 'cybersecurity-essentials-webinar',
    kind: 'Certificate of Participation',
    title: 'Cybersecurity Essentials: Protect Your Data. Secure Your Business.',
    issuer: 'MV Consultancy',
    issued: 'September 20, 2026',
    details: '1-hour webinar · Google Meet',
    icon: 'calendar',
    accent: 'credential-rose',
    image: cybersecurityEssentialsCertificate,
  },
]
