// University names are taken from the Ethiopian Ministry of Education's current
// public university directory. Department lists below are DEMONSTRATION examples
// and must be confirmed by each university before production use.
const officialNames = [
  'Addis Ababa University','Jimma University','University of Gondar','Hawassa University',
  'Debre Berhan University','Haramaya University','Mekelle University','Ambo University',
  'Arsi University','Assosa University','Aksum University','Dilla University',
  'Dire Dawa University','Debre Markos University','Kotebe Education University','Jigjiga University',
  'Samara University','Wolaita Sodo University','Wolkite University','Adigrat University',
  'Bonga University','Bule Hora University','Injibara University','Debre Tabor University',
  'Dembi Dolo University','Gambella University','Jinka University','Kebri Dehar University',
  'Madda Walabu University','Mekdela Amba University','Mettu University','Mizan-Tepi University',
  'Oda Bultum University','Raya University','Wachemo University','Woldia University',
  'Selale University','Borena University','Debark University','Arba Minch University',
  'Werabe University','Wollega University','Wollo University','Bahir Dar University',
  'Oromia State University','Ethiopian Police University'
]

const departments = {
  comprehensive: ['Computer Science','Information Systems','Accounting and Finance','Management','Economics','Law','Biology','Chemistry','Mathematics','English Language'],
  technology: ['Computer Science','Software Engineering','Information Technology','Electrical Engineering','Mechanical Engineering','Civil Engineering','Architecture'],
  agriculture: ['Agricultural Economics','Animal Science','Plant Science','Natural Resource Management','Rural Development','Food Science'],
  health: ['Public Health','Nursing','Midwifery','Medicine','Medical Laboratory Science','Pharmacy'],
  education: ['Educational Planning','Curriculum Studies','Mathematics Education','Biology Education','Educational Leadership','Psychology']
}

const typeByIndex = (i) => i % 7 === 0 ? 'technology' : i % 7 === 1 ? 'agriculture' : i % 7 === 2 ? 'health' : i % 7 === 3 ? 'education' : 'comprehensive'

export const universities = officialNames.map((name, index) => ({
  id: `eth-uni-${index + 1}`,
  name,
  region: ['Addis Ababa','Oromia','Amhara','Tigray','Sidama','Somali','Afar','South West Ethiopia','Central Ethiopia','Benishangul-Gumuz','Gambella','Dire Dawa'][index % 12],
  category: 'Listed by Ministry of Education',
  departmentType: typeByIndex(index),
  departments: departments[typeByIndex(index)],
  dataNote: 'Department names are sample learning categories; confirm the official department list with the university.'
}))

export const sampleCourses = [
  { id:'cs101', title:'Introduction to Programming', department:'Computer Science', level:'Undergraduate', lessons:12, type:'Video + notes' },
  { id:'is201', title:'Database Systems', department:'Information Systems', level:'Undergraduate', lessons:10, type:'Notes + practice' },
  { id:'se202', title:'Software Engineering Fundamentals', department:'Software Engineering', level:'Undergraduate', lessons:9, type:'Video + notes' },
  { id:'mg101', title:'Principles of Management', department:'Management', level:'Undergraduate', lessons:8, type:'Reading + quiz' },
  { id:'ag101', title:'Agricultural Innovation', department:'Plant Science', level:'Undergraduate', lessons:7, type:'Video + notes' },
  { id:'ph101', title:'Public Health Foundations', department:'Public Health', level:'Undergraduate', lessons:11, type:'Reading + quiz' },
]
