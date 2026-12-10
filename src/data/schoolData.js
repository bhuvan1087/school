const photos = {
  campus: '/images/school-campus.png',
  building: '/images/school-building.png',
  founder: '/images/founder-portrait.png',
  principal: '/images/principal-lavanya.png',
  classroom: '/images/classroom.png',
  science: '/images/science-lab.png',
  library: '/images/library.png',
  sports: '/images/sports-ground.png',
  arts: '/images/art-room.png',
  annual: '/images/annual-day.png',
  students: '/images/school-assembly.png',
  graduation: '/images/student-achievement.png',
  bus: '/images/school-transport.png',
}

export const schoolData = {
  name: 'Dayanand High School',
  shortName: 'Dayanand',
  tagline: 'Learning for life.',
  eyebrow: 'Welcome to Dayanand High School',
  introduction: 'Building knowledge, character, and confidence through a balanced education for every student.',
  heroImage: photos.campus,
  stats: [
    { value: 1250, suffix: '+', label: 'students learning every day' },
    { value: 86, suffix: '', label: 'dedicated teachers' },
    { value: 32, suffix: '', label: 'years of learning' },
    { value: 98, suffix: '%', label: 'Class X pass rate' },
  ],
  about: {
    kicker: 'Strong values. Bright possibilities.',
    title: 'A strong foundation for every student’s future.',
    body: 'At Dayanand High School, learning brings together strong academics, dedicated teachers, and the confidence to explore new interests. Since 1994, we have worked to help every student grow in knowledge, character, and responsibility.',
    vision: 'To help young people become thoughtful, capable citizens who contribute with confidence and compassion.',
    mission: 'To give each student a solid academic foundation, support their individual strengths, and build the values and skills they need for life.',
    image: photos.building,
  },
  leadership: [
    { name: 'Arjun Mehra', role: 'Founder & Chairperson', note: 'A lifelong educator who believes a great school should feel like a second home and open like a first door.', image: photos.founder, initials: 'AM' },
    { name: 'Lavanya', role: 'Principal', note: 'A committed educator who encourages confident learning, strong values, and the growth of every student.', image: photos.principal, initials: 'L' },
  ],
  achievements: [
    { year: '2025', category: 'Academics', title: 'A year of strong board results', note: 'Our students achieved a 98% Class X pass rate, with many earning distinction across core subjects.', image: photos.graduation },
    { year: '2024', category: 'Community', title: 'Learning that reaches further', note: 'Students led a year of reading and service projects with local community learning centres.', image: photos.students },
    { year: '2024', category: 'Sports', title: 'District champions, together', note: 'Our U-16 football team brought home the district cup and a recognition for sportsmanship.', image: photos.sports },
  ],
  testimonials: [
    { quote: 'My teachers encourage me to ask questions and take part in every activity. I feel much more confident speaking in front of my class.', author: 'Aanya S.', detail: 'Student, Class X' },
    { quote: 'The school gives equal importance to studies, sports, and good values. I have found a place to learn and discover what I enjoy.', author: 'Rohan M.', detail: 'Student, Class IX' },
    { quote: 'Teachers know the students well and are always ready to guide them. We have seen our child grow in confidence and responsibility.', author: 'Parent community', detail: 'Dayanand High School' },
  ],
  facilities: [
    { title: 'Spaces that spark ideas', type: 'Smart classrooms', image: photos.classroom },
    { title: 'Little discoveries, big wonder', type: 'Science & innovation labs', image: photos.science },
    { title: 'A quiet corner of everywhere', type: 'Library & reading garden', image: photos.library },
    { title: 'Room to play, room to grow', type: 'Sports & movement', image: photos.sports },
    { title: 'A canvas of possibilities', type: 'Arts & performance', image: photos.arts },
    { title: 'Every journey, cared for', type: 'Safe school transport', image: photos.bus },
  ],
  gallery: [
    { image: photos.classroom, caption: 'Learning together', shape: 'tall' },
    { image: photos.annual, caption: 'A night to remember', shape: '' },
    { image: photos.sports, caption: 'Finding our stride', shape: '' },
    { image: photos.arts, caption: 'Making something lovely', shape: 'wide' },
    { image: photos.students, caption: 'Good friends, good days', shape: '' },
  ],
  contact: {
    address: 'Amarchinta, Wanaparthy District, Telangana 509130, India',
    phone: '+91 80 4567 8900',
    email: 'info@dayanandhighschool.edu.in',
    whatsapp: '918045678900',
    maps: 'https://maps.google.com/?q=Amarchinta%2C+Wanaparthy%2C+Telangana+509130',
    mapEmbed: 'https://maps.google.com/maps?q=Amarchinta%2C%20Wanaparthy%2C%20Telangana%20509130&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
}

export { photos }
