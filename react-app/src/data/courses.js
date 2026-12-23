// The eight programme names and order follow the IISMS admissions poster.
// Only the fire and safety programme has a course outline supplied separately.
export const courses = [
  {
    slug: 'occupational-health-and-safety',
    title: 'Diploma in Occupational Health Safety & Environment',
    image: '/media/occupational-safety.jpg',
    imageAlt: 'Illustrative occupational safety training with protective equipment',
  },
  {
    slug: 'advanced-health-and-safety-management',
    title: 'Advanced Diploma in Health and Safety Management',
    image: '/media/health-safety.jpg',
    imageAlt: 'Illustrative health and safety training in a workshop',
  },
  {
    slug: 'professional-industrial-safety',
    title: 'Professional Diploma in Industrial Safety',
    image: '/media/industrial-safety.jpg',
    imageAlt: 'Illustrative industrial safety inspection',
  },
  {
    slug: 'construction-safety-management',
    title: 'Diploma in Construction Safety Management',
    image: '/media/construction-safety.jpg',
    imageAlt: 'Illustrative construction site safety training',
  },
  {
    slug: 'fire-and-safety-engineering',
    title: 'Diploma in Fire and Safety Engineering',
    summary: 'Explore fire prevention, protection systems, emergency response, and safety management.',
    description: 'A one year programme focused on fire engineering and firefighting methods alongside wider HSE and industry safety topics, including first aid, CPR, and practical training.',
    duration: '1 Year',
    mode: 'Online / Offline',
    image: '/media/fire-safety.jpg',
    imageAlt: 'Illustrative fire safety trainees practising extinguisher use',
    topics: ['Fire engineering', 'Firefighting equipment', 'Fire protection systems', 'Industrial and construction safety', 'HSE management', 'Oil and gas and chemical industry safety', 'Fire service hydraulics', 'First aid and CPR', 'Practical training'],
  },
  {
    slug: 'oil-and-gas-safety-management',
    title: 'Diploma in Oil & Gas Safety Management',
    image: '/media/oil-gas-safety.jpg',
    imageAlt: 'Illustrative oil and gas facility safety training',
  },
  {
    slug: 'environmental-management',
    title: 'Diploma in Environmental Management',
    image: '/media/environmental-management.jpg',
    imageAlt: 'Illustrative environmental monitoring training',
  },
  {
    slug: 'hse-management',
    title: 'Diploma in HSE Management',
    image: '/media/hero-training.jpg',
    imageAlt: 'Illustrative safety management training',
  },
];

export const posterProgramSlugs = courses.map((course) => course.slug);
