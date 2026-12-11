// Content source: TEDAC company brochure (final update), Service Description, Project Descriptions and Brand Colour Specification.
import { p, project } from './images';

export const SITE = {
  name: 'TEDAC Engineering Limited',
  short: 'TEDAC',
  url: 'https://tedacengineering.com',
  tagline: 'Top-notch engineering design and construction services',
  sign: 'Building tomorrow. Together.',
  email: 'info@tedacengineering.com',
  salesEmail: 'sales@tedacengineering.com',
  phone: '', // The final brochure lists no phone number. Add one here (e.g. '+234 ...') and it appears across the site.
  tel: '',
  address: ['8 Panama Estate, Trans Amadi', 'Port Harcourt 500101', 'Rivers State, Nigeria'],
  // Add the real profile links; icons only appear when a link is set.
  social: { linkedin: '', facebook: '', youtube: '' },
};

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/news', label: 'News' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export const PILLARS = [
  ['Engineering design', 'Sound technical judgement from first assessment'],
  ['Project execution', 'Field delivery planned, supervised and handed over'],
  ['Technical excellence', 'Safety, quality and efficiency on every site'],
];

export const INTRO = [
  'TEDAC Engineering Limited is a multidisciplinary engineering and technical solutions provider serving the energy and industrial sectors. The company delivers engineering consultancy, technical design, project services and professional development, supporting clients across the project lifecycle from concept through execution.',
  'TEDAC combines engineering expertise, practical experience and contemporary technology to address technical requirements with precision and purpose. Each engagement is shaped around the specific objectives of the client, with a focus on sound engineering, safety, efficiency and dependable execution.',
  'The company’s growth is built on technical excellence, strategic collaboration and the continuous advancement of its capabilities. TEDAC works alongside established organisations, industry professionals and technical specialists, bringing together complementary expertise to strengthen project delivery.',
  'TEDAC is building its reputation through the quality of its technical work, the reliability of its delivery and the strength of its professional relationships, guided by innovation, integrity and continuous improvement.',
];

export const STATS = [
  { n: 9, s: '', icon: 'layers', l: 'Service lines under one roof', d: 'From fabrication to asset integrity' },
  { n: 3, s: '', icon: 'hardhat', l: 'Flagship projects completed', d: 'Delivered in 2025 and 2026' },
  { n: 6, s: '', icon: 'handshake', l: 'Project partners', d: 'Established Nigerian firms' },
  { n: 11, s: '', icon: 'building', l: 'Indirect clients', d: 'Leading names in Nigerian energy' },
];

const S = (slug, title, short, points) => ({ slug, title, short, points });
export const SERVICES = [
  S('mechanical-fabrication-installation', 'Mechanical Fabrication & Installation', 'Fabrication, assembly and installation of mechanical components and structures for industrial, construction and oil and gas projects, in accordance with approved engineering drawings and specifications.', ['Fabrication, assembly and installation of mechanical components and structures', 'Work to approved engineering drawings and project specifications', 'Installation carried out to project installation requirements']),
  S('pipeline-plant-construction', 'Pipeline & Plant Construction', 'Construction and installation of pipeline systems and associated plant facilities for oil and gas and industrial projects, guided by approved designs and technical specifications.', ['Pipeline systems and associated plant facilities', 'Oil and gas and industrial projects', 'Execution guided by approved designs and technical specifications']),
  S('civil-works', 'Civil Works', 'Civil engineering and construction services for building, infrastructure and industrial projects, including site preparation, foundations and associated construction activities.', ['Site preparation and foundations', 'Civil and structural construction for project development', 'Building, infrastructure and industrial projects']),
  S('project-supervision', 'Project Supervision', 'Supervision that supports effective execution of engineering and construction works: monitoring progress, coordinating site activities and confirming work meets drawings, specifications, quality requirements and schedules.', ['Monitoring of work progress', 'Coordination of site activities', 'Work checked against drawings, specifications, quality requirements and schedules']),
  S('machine-tools-equipment-supply', 'Machine Tools & Technical Equipment Supply', 'We facilitate the supply of machine tools and technical equipment for industrial, engineering and construction applications, sourced against each client’s operational needs and specifications.', ['Sourcing of equipment and materials to operational needs and specifications', 'Attention to suitability and quality', 'Timely delivery']),
  S('flange-management-torquing', 'Flange Management & Torquing', 'Flange management and torquing for mechanical and piping installations, supporting the proper assembly and tightening of bolted flange connections to specified torque requirements.', ['Assembly and tightening of bolted flange connections', 'Specified torque requirements and applicable work procedures', 'Support for the integrity of mechanical connections']),
  S('technical-manpower-supply', 'Technical Manpower Supply', 'Technical manpower for engineering, construction and industrial operations, with personnel whose skills and experience align with specific project and operational assignments.', ['Sourcing and provision of technical personnel', 'Skills and experience matched to each assignment', 'Support for engineering, construction and industrial operations']),
  S('project-management-general-contracting', 'Project Management & General Contracting', 'Project management and general contracting for engineering and construction assignments, coordinating activities, resources, procurement and execution from initial planning through to completion.', ['Coordination of project activities, resources and procurement', 'Execution in line with agreed contractual requirements', 'From initial planning through to project completion']),
  S('asset-integrity-reliability', 'Asset Integrity & Reliability', 'Asset integrity and reliability support for industrial and oil and gas facilities, directed towards the condition, integrity and dependable operation of equipment and infrastructure.', ['Support for the condition and integrity of equipment and infrastructure', 'Dependable operation of facilities', 'Scope set by client requirements and each assignment']),
].map((s, i) => ({ ...s, image: p(`service-${i + 1}`) }));

export const SERVICES_INTRO = 'TEDAC Engineering Limited provides engineering, construction and technical support services to clients across the oil and gas, energy, industrial and construction sectors. We work to understand the requirements of each assignment and provide the technical resources, personnel and coordination needed to support its execution.';

export const PROCESS = [
  ['Assess', 'We study the scope, site and objectives before any work is planned.'],
  ['Design', 'Detailed engineering, reviews and constructability checks shape the solution.'],
  ['Procure', 'Materials, equipment and technical resources are sourced against specification.'],
  ['Execute', 'Civil, mechanical, piping and electrical works are built and supervised on site.'],
  ['Commission', 'Tie-in, testing, commissioning and a documented handover to the client.'],
];

export const INDUSTRIES = [
  { t: 'Oil and gas facilities', d: 'Flow stations, compressor packages and metering systems.', image: p('industry-1') },
  { t: 'Energy infrastructure', d: 'Power distribution, generator and control facilities.', image: p('industry-2') },
  { t: 'Industrial plants', d: 'Fabrication, piping and installation works.', image: p('industry-3') },
  { t: 'Construction and civil', d: 'Foundations, structures and site works.', image: p('industry-4') },
];

export const WHY = [
  ['Client accountability', 'TEDAC takes ownership of the outcome, not simply the deliverable. The company takes time to understand each client’s specific requirements and shapes its approach accordingly, building relationships through clear communication and consistent follow-through.'],
  ['Integrated technical capability', 'With expertise spanning engineering, fabrication, construction and project management, TEDAC brings complementary capabilities together within a single coordinated structure, supported by established partnerships where broader technical reach is required.'],
  ['Safety first', 'Safety is central to every project TEDAC undertakes. The company is committed to responsible site practices that protect personnel, clients, assets and the surrounding environment.'],
  ['Quality assurance', 'TEDAC is committed to maintaining the technical quality and professional standards expected across its areas of operation, with attention to applicable requirements throughout project execution.'],
  ['Timely and reliable delivery', 'Project coordination is structured around clear planning, effective communication and close monitoring to support timely execution without compromising quality.'],
  ['Qualified technical personnel', 'Every project is supported by qualified engineers, technicians and skilled site personnel, selected to match the specific technical and field requirements of the work.'],
];

export const VALUES = [
  ['Innovation', 'Contemporary technology applied with precision and purpose.'],
  ['Integrity', 'Clear communication and honest reporting in every engagement.'],
  ['Continuous improvement', 'Constantly advancing our capabilities, processes and people.'],
  ['Safety', 'Hazards identified and controlled before they cause harm.'],
];

export const PARTNERS = [
  { name: 'JompaHeros Global Services Ltd', logo: null, text: 'Indigenous Nigerian company providing Engineering, Procurement and Construction (EPC) services, with proven expertise in project management, facility upgrades and turnkey solutions across the construction and oil and gas industries. Sole representative of FOTRIC in Nigeria for facility integrity testing.' },
  { name: 'FWE Western Energy Ltd', logo: '/images/partners/fwe.png', text: 'A leading indigenous Nigerian oil and gas services company providing specialised Engineering, Procurement, Installation, Construction and Commissioning (EPICC) solutions across complex onshore and offshore projects spanning upstream, downstream, LNG and power generation.' },
  { name: 'QED International (Oil & Gas) Nigeria Ltd', logo: '/images/partners/qedi.png', text: 'An indigenous provider of engineering design, technical recruitment, commissioning and operation management, technical training, procurement, construction and installation (EPCI) in West Africa.' },
  { name: 'NIVAFER Engineering & Construction Ltd', logo: '/images/partners/nivafer.png', text: 'A steel fabrication and erection company serving the oil and gas industry alongside other steel and allied industries. With about 40 years of experience, NIVAFER is an accepted industry leader in structural steel fabrication.' },
  { name: 'Nathan Christopher Ltd', logo: '/images/partners/nathan-christopher.png', text: 'An indigenous construction, electrification and civil engineering firm delivering cost-effective, high-quality infrastructure for private and public sector organisations across Nigeria through collaborative work ethics, local talent engagement and strict technical supervision.' },
  { name: 'Stanodali Contracting Services Ltd', logo: '/images/partners/stanodali.png', text: 'An indigenous engineering and contracting company incorporated in Nigeria and headquartered in Delta State, specialising in civil engineering works, electrical infrastructure, procurement and facility maintenance for oil and gas and community infrastructure developments.' },
];

export const CLIENTS = [
  ['NNPC', 'nnpc'], ['Newcross Exploration & Production', 'newcross'], ['Seplat Energy', 'seplat'], ['Julius Berger', 'julius-berger'],
  ['ND Western', 'nd-western'], ['SNEPCo', 'snepco'], ['Pan Ocean', 'pan-ocean'], ['First Hydrocarbon Nigeria', 'fhn'],
  ['Oando', 'oando'], ['Aradel Holdings', 'aradel'], ['Energia', 'energia'],
].map(([name, file]) => ({ name, logo: `/images/clients/${file}.png` }));

export const POLICIES = [
  { id: 'hse', title: 'HSE policy', intro: 'TEDAC protects the health and safety of its employees, clients, contractors, visitors and the public, and the environment. Health, Safety and Environmental considerations are integrated into every stage of project execution, in compliance with all applicable statutory, regulatory and industry requirements.', points: ['Identify and control hazards and risks before they result in injury, illness, property damage or environmental harm, supported by PPE where required', 'Comply with applicable laws, regulations and industry HSE standards', 'Ensure employees and contractors are trained, competent and equipped to work safely', 'Encourage participation through hazard reporting, safety observations, inductions, toolbox meetings and site briefings', 'Prevent pollution and minimise environmental impact', 'Investigate incidents and hazards and apply corrective and preventive measures'], close: 'HSE performance is continually reviewed. All employees, contractors and other persons working under TEDAC’s activities must comply with this policy.' },
  { id: 'alcohol-drugs', title: 'Alcohol & drug policy', intro: 'Impairment endangers our people, our clients, our assets and the environment, so TEDAC maintains a strict zero-tolerance policy on working under the influence.', points: ['Prohibit working while impaired by alcohol, illegal drugs or other substances', 'Prohibit possession, use, distribution or sale of illegal drugs and unauthorised alcohol on premises, project sites and during company activities', 'Promote awareness of the health, safety and performance risks of alcohol and drug misuse', 'Restrict access and remove from duty any person reasonably believed to be impaired', 'Take disciplinary or contractual action for confirmed breaches, subject to due process'], close: 'All employees, contractors and personnel engaged in TEDAC’s activities must comply.' },
  { id: 'nigerian-content', title: 'Nigerian content policy', intro: 'TEDAC is committed to developing Nigerian capacity and promoting meaningful participation of Nigerian personnel, businesses and service providers, supporting local expertise, employment and indigenous enterprise.', points: ['Engage qualified Nigerian personnel and indigenous suppliers, contractors and service providers where capabilities meet project requirements', 'Support skills development, knowledge transfer and practical technical exposure', 'Collaborate with clients, partners and stakeholders while maintaining required quality and standards'], close: 'All employees must comply with this policy and applicable Nigerian Content requirements.' },
  { id: 'quality', title: 'Quality policy', intro: 'TEDAC delivers quality services that meet client requirements and applicable standards across its engineering, construction, technical supply, project management and asset integrity activities, with emphasis on consistency, technical accuracy and reliable delivery.', points: ['Meet agreed client requirements and project specifications', 'Ensure quality requirements are understood by the personnel involved', 'Identify and resolve issues that may affect delivery or project outcomes', 'Comply with applicable statutory, regulatory and industry requirements', 'Review the policy periodically to keep it relevant'], close: 'All personnel are expected to uphold the quality requirements applicable to their roles.' },
];

const gallery = (slug, n, title) => Array.from({ length: n }, (_, i) => {
  const k = String(i + 1).padStart(2, '0');
  return { src: project(slug, k), thumb: project(slug, `${k}-thumb`), alt: `${title}, site photo ${i + 1}` };
});

export const PROJECTS = [
  {
    slug: 'ogini-flow-station-tank-project',
    short: '2 x 40K bbl Tank Project, Ogini Flow Station',
    title: 'Procurement and Installation of MCC, Distribution System, Civil Works, Installation and Commissioning for 2 x 40K bbls Tank Project',
    place: 'Ogini Oil Field, OML 26, Delta State', status: 'Completed', year: '2025', type: 'Civil and foundation works',
    summary: 'Civil and foundation engineering works supporting the 2 x 40K bbl tank project at the Ogini Flow Station in the Western Niger Delta.',
    overview: 'TEDAC executed civil and foundation engineering works supporting the 2 x 40k bbl Tank Project at the Ogini Flow Station in the Western Niger Delta (OML 26, Delta State). The work covered foundations for the MCC and control room platform, generator facilities, skids and ancillary equipment. All concrete and foundation works were delivered in line with project specifications and BS EN 206 standards.',
    highlights: ['Constructed foundations for the MCC and control room platform, generators and generator bay, instrument air compressor and receiver, skids and ancillary equipment.', 'Executed structural concrete works in accordance with BS EN 206 standards and project quality requirements.', 'Prepared civil infrastructure to support power distribution, switchboard enclosures and field operations at the Ogini Flow Station.'],
    cover: project('ogini-flow-station-tank-project', 'cover'), gallery: gallery('ogini-flow-station-tank-project', 14, 'Ogini Flow Station tank project'),
  },
  {
    slug: 'ughelli-east-gaslift-compressor',
    short: '5MMSCF/D Gaslift Compressor Package, Ughelli East',
    title: 'Installation and Commissioning of 5MMSCF/D Gaslift Compressor Package and Associated Facilities',
    place: 'Ughelli East, OML 34 JV Asset', status: 'Completed', year: '2026', type: 'Installation and commissioning',
    summary: 'Detailed engineering design, procurement, construction, tie-in and commissioning of a gaslift compressor package at Ughelli East.',
    overview: 'TEDAC executed the installation and commissioning of a 5MMSCF/D gaslift compressor package and associated facilities at the Ughelli-East location within the OML 34 JV Asset. The completed scope covered detailed engineering design, bulk material procurement, civil and structural works, mechanical piping, electrical and instrumentation installations, tie-in to existing flow station facilities and full commissioning handover.',
    highlights: ['Executed Detailed Engineering Design (DED), including HAZOP, SAFOP and constructability reviews, alongside FTO and CASHES compliance.', 'Installed the new gaslift compressor package and executed interconnecting piping.', 'Integrated the new package into existing flow station facilities and conducted pre-commissioning and start-up test runs.'],
    cover: project('ughelli-east-gaslift-compressor', 'cover'), gallery: gallery('ughelli-east-gaslift-compressor', 9, 'Ughelli East gaslift compressor project'),
  },
  {
    slug: 'oghara-lact-unit',
    short: '30K BOPD LACT Unit Installation, Oghara',
    title: 'Installation of a 30K BOPD LACT Unit, Oghara, Delta State',
    place: 'Oghara, Delta State', status: 'Completed', year: '2026', type: 'Fabrication and installation',
    summary: 'Qualification testing, fabrication and installation of a 30K BOPD Lease Automatic Custody Transfer unit.',
    overview: 'TEDAC executed works for the installation of a 30K BOPD Lease Automatic Custody Transfer (LACT) unit in Oghara, Delta State. Key execution activities included Procedure Qualification Tests (PQT) and Welder Qualification Tests (WQT), Radiographic Testing (RT) on weld test pieces to verify approved welders, and the preparation, fitting and welding of pipe joints for full fabrication and installation.',
    highlights: ['Conducted Procedure Qualification Tests and Welder Qualification Tests for the 30K BOPD LACT unit installation.', 'Completed Radiographic Testing on weld test pieces to formally verify welder approvals.', 'Prepared, fitted and welded pipe joints to support full fabrication and installation works.'],
    cover: project('oghara-lact-unit', 'cover'), gallery: gallery('oghara-lact-unit', 12, 'Oghara LACT unit installation'),
  },
];

// Shown until the first article is published in the admin (Sanity). Written only from the company's project descriptions.
export const NEWS = [
  { slug: 'lact-unit-oghara-completed', date: '2026', cat: 'Project update', title: '30K BOPD LACT unit installation completed at Oghara', excerpt: 'Qualification testing, welding and installation works delivered in Delta State.', image: p('news-1'), body: ['TEDAC Engineering Limited has completed works for the installation of a 30K BOPD Lease Automatic Custody Transfer (LACT) unit in Oghara, Delta State.', 'Execution included Procedure Qualification Tests and Welder Qualification Tests, with Radiographic Testing on weld test pieces to formally verify approved welders, followed by the preparation, fitting and welding of pipe joints for full fabrication and installation.'] },
  { slug: 'gaslift-compressor-ughelli-east', date: '2026', cat: 'Project update', title: 'Gaslift compressor package installed and commissioned at Ughelli East', excerpt: 'A 5MMSCF/D package integrated into existing flow station facilities within the OML 34 JV Asset.', image: p('news-2'), body: ['TEDAC executed the installation and commissioning of a 5MMSCF/D gaslift compressor package and associated facilities at Ughelli East.', 'The scope covered detailed engineering design, bulk material procurement, civil and structural works, mechanical piping, electrical and instrumentation installations, tie-in to existing facilities and full commissioning handover.'] },
  { slug: 'ogini-flow-station-foundations', date: '2025', cat: 'Project update', title: 'Foundation works delivered for the Ogini Flow Station tank project', excerpt: 'Civil and foundation engineering for the MCC platform, generators and ancillary equipment.', image: p('news-3'), body: ['TEDAC delivered civil and foundation engineering works supporting the 2 x 40K bbl Tank Project at the Ogini Flow Station (OML 26, Delta State).', 'Foundations were built for the MCC and control room platform, generators and generator bay, instrument air compressor and receiver, skids and ancillary equipment, with concrete works executed to BS EN 206 standards.'] },
];

// No vacancies are listed until real ones are published in the admin (Sanity).
export const ROLES = [];
