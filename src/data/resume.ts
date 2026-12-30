import { Braces, Cloud, Cpu, BriefcaseBusiness, Coffee, HeartHandshake, Compass, CodeXml, ChartNoAxesCombined, type LucideIcon } from 'lucide-react';

interface Employer {
  company: string;
  logo: string;
  roles: Role[];
}

interface Role {
  position: string;
  client?: string;
  location?: string;
  time: string;
  description: string;
  description_extra?: string;
  technologies?: string[];
}


export interface Skill {
  label: string;
  icon: LucideIcon;
}

interface Resume {
  summary: string;
  highlights: string[];
  experience: Employer[];
  skills: Skill[];
  legacyEngineering: Skill[];
}

const resume: Resume = {
  summary: 'I lead a community-first coffee roasting business with a focus on product excellence, hospitality, and sustainable growth. My background in software engineering informs how I build systems, design customer experiences, and scale operations with clarity and discipline. I thrive at the intersection of craft, business, and technology.',
  highlights: [
    'Own end-to-end business strategy, pricing, operations, and customer experience for a specialty roaster and cafe.',
    'Build data-informed systems for inventory, roasting schedules, and service quality to keep teams aligned.',
    'Lead cross-functional teams with a high bar for craft, empathy, and execution.'
  ],
  experience: [
    {
      company: 'Culto al Perro Café',
      logo: 'perro.svg',
      roles: [
        {
          position: 'Director of Business & CEO / Head Roaster',
          location: 'Hermosillo, MX',
          time: '2020 - Present',
          description: 'Lead the business across brand, operations, finance, and customer experience while owning the roasting program from sourcing to production.',
          description_extra: 'Designed the operating system for the business: demand planning, inventory cadence, quality standards, and a hospitality-led retail flow that prioritizes community.'
        }
      ]
    },
    {
      company: 'Taller Lobo y Osa',
      logo: 'lobo-y-osa.svg',
      roles: [
        {
          position: 'Business Development Director & CTO',
          location: 'Hermosillo, MX',
          time: 'Jan 2025 - Present',
          description: 'I lead business development and set the technology strategy for a branding and design studio in Hermosillo.'
        }
      ]
    },
    {
      company: 'Probably Genetic',
      logo: 'probably-genetic.svg',
      roles: [
        {
          position: 'R&D Consultant',
          time: 'Dec 2026 - Present',
          description: 'I consult on research and development projects, including **AI-assisted phenotype harmonization**.'
        },
        {
          position: 'Senior Software Engineer (Founding Engineer)',
          location: 'Remote',
          time: 'Jan 2022 - Dec 2025',
          description: 'As a **Founding Engineer**, I led core initiatives across infrastructure, internal tooling, and patient genomics workflows. I owned and evolved critical services across our Django monorepo—powering our ChatPG (LLM based) intake/symptom checker, sequencing workflows, and sequencing operations.',
          description_extra: 'Role concluded on **Dec 31, 2025**. I designed and maintained Terraform infrastructure for AWS, integrated AWS Batch pipelines for genomic processing, and built internal tools using Retool that supported operations, data, and sequencing teams.',
          technologies: [
            'Python',
            'Django 4.2',
            'Postgres',
            'TypeScript',
            'NextJS',
            'AWS',
            'Terraform',
            'AWS Batch',
            'SQS',
            'Retool',
            'Temporal',
            'Poetry'
          ]
        }
      ]
    },
    {
      company: 'Hims & Hers Inc',
      logo: 'hims-hers.svg',
      roles: [
        {
          position: 'Software Engineer',
          location: 'Remote',
          time: '2021 - 2022',
          description: 'Worked on the EMR Backend team, improving systems that support clinicians and healthcare providers in managing prescriptions and patient records across the Hims & Hers platform.',
          description_extra: 'Focused on maintaining and optimizing internal tooling and backend workflows.',
          technologies: [
            'Kotlin',
            'Spring Boot',
            'Java 8, 11',
            'PostgresSQL'
          ]
        }
      ]
    },
    {
      company: 'Switchfly Inc',
      logo: 'switchfly.svg',
      roles: [
        {
          position: 'Software Engineer',
          location: 'Remote',
          time: '2021 - Dec 2021',
          description: 'Supported enhancements to the RJ45 internal platform, focusing on stability, performance, and integration reliability with external partners.',
          description_extra: 'Worked on identifying and fixing memory issues in Java-based services to enable smoother transitions to modern infrastructure.',
          technologies: [
            'Java 8, 11',
            'EmberJS',
            'Oracle Cloud Infrastructure',
            'PostgresSQL'
          ]
        }
      ]
    },
    {
      company: 'Pioneer Works, Inc, Homebase',
      logo: 'homebase.svg',
      roles: [
        {
          position: 'Mobile & API - Tech Lead',
          location: 'Remote',
          time: '2019 - 2020',
          description: 'As a **Tech Lead**, I collaborated with the mobile engineering and API teams to define backend architecture and guide implementation across native apps and services. I led technical decision-making around API design, resource modeling, and integration patterns.',
          description_extra: 'Led fully remote teams across the US, Egypt, and Mexico to deliver consistent product updates and backend improvements.',
          technologies: [
            'Ruby',
            'RoR',
            'Android with Java and Kotlin',
            'Objective-C and Swift'
          ]
        },
        {
          position: 'Senior Software Engineer',
          location: 'Remote',
          time: '2018 - 2020',
          description: 'Worked across the full stack at Homebase, contributing to mobile (Android/iOS), web, and backend services. Helped scale the product to over **1,000,000+** mobile installs in the US by building robust APIs, native features, and internal tools.',
          technologies: [
            'Ruby',
            'RoR',
            'React and Redux (Web app)',
            'Android with Java and Kotlin',
            'Objective-C and Swift',
            'AWS Kinesis/Firehose/Redshift for internal analytics.'
          ]
        }
      ]
    },
    {
      company: 'Nearsoft Inc',
      logo: 'nearsoft.png',
      roles: [
        {
          position: 'Team Lead',
          location: 'Hermosillo',
          time: '2016 - 2018',
          description: 'Led a cross-functional team to develop a suite of e-commerce tools and integrations for a Canadian retail client. Managed project delivery, code reviews, and platform scaling across multiple technologies and APIs.',
          technologies: [
            'PHP + Wordpress + woocommerce',
            'Shopify API',
            'Digital Ocean',
            'Java and VertX',
            'NodeJS',
            'Ruby on Rails'
          ]
        },
        {
          client: 'Zed Connect',
          position: 'Senior Software Engineer',
          location: 'Hermosillo',
          time: '2018 - 2018',
          description: 'Led key deployment and integration efforts in a connected vehicle platform, supporting engineering operations and API development for IoT telemetry data.',
          description_extra: '**Proposed** and helped design an event-driven architecture to streamline and scale communication between IoT devices and our backend.',
          technologies: [
            'Java 8',
            'Spring Boot, MVC, Security, Batch',
            'MySQL',
            'AWS DynamoDB, Kinesis, Firehose, S3 and EC2'
          ]
        },
        {
          client: 'Switchfly Inc',
          position: 'Software Engineer',
          location: 'Hermosillo',
          time: '2013 - 2016',
          description: 'Worked across all layers of a large-scale travel platform, modernizing legacy Java + ColdFusion codebases and contributing to new frontend development in EmberJS.',
          description_extra: 'Led development of mission-critical third-party connectors for major clients, including **American Express**, **American Airlines**, **Aeromexico**, and **LATAM Airlines**.',
          technologies: [
            'Java 6,7,8',
            'EmberJS',
            'ColdFusion',
            'JavaScript',
            'PostgresSQL'
          ]
        }
      ]
    }
  ],
  skills: [
    { label: 'Business Operations', icon: BriefcaseBusiness },
    { label: 'Roasting & Sourcing', icon: Coffee },
    { label: 'Brand & Customer Experience', icon: HeartHandshake },
    { label: 'Product & Strategy', icon: Compass },
    { label: 'AI-Assisted Software Engineering', icon: CodeXml },
    { label: 'Data & Analytics', icon: ChartNoAxesCombined },
  ],
  legacyEngineering: [
    { label: 'Python & Django', icon: Braces },
    { label: 'Java & JVM', icon: Cpu },
    { label: 'Cloud Infrastructure', icon: Cloud },
  ]
};

export default resume;
