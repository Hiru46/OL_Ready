const subjectCatalog = {
  SINHALA: {
    slug: 'sinhala',
    name: 'සිංහල',
    description: 'සිංහල භාෂාව අධ්‍යයනය',
    color: 'from-red-500 to-pink-500',
    icon: '📖',
  },
  ENGLISH: {
    slug: 'english',
    name: 'ඉංග්‍රීසි',
    description: 'English Language Learning',
    color: 'from-blue-500 to-cyan-500',
    icon: '🌐',
  },
  MATHS: {
    slug: 'maths',
    name: 'ගණිතය',
    description: 'ගණිතය අධ්‍යයනය',
    color: 'from-green-500 to-emerald-500',
    icon: '🔢',
  },
  SCIENCE: {
    slug: 'science',
    name: 'විද්‍යාව',
    description: 'විද්‍යා විෂයයන් අධ්‍යයනය',
    color: 'from-purple-500 to-indigo-500',
    icon: '🧪',
  },
  BUDDHISM: {
    slug: 'buddhism',
    name: 'බුද්ධ ධර්ම',
    description: 'බුද්ධ ධර්ම අධ්‍යයනය',
    color: 'from-yellow-500 to-orange-500',
    icon: '🙏',
  },
  HISTORY: {
    slug: 'history',
    name: 'ඉතිහාසය',
    description: 'ඉතිහාසය අධ්‍යයනය',
    color: 'from-amber-500 to-red-500',
    icon: '🏛️',
  },
}

export const subjectSlugToCode = Object.fromEntries(
  Object.entries(subjectCatalog).map(([code, meta]) => [meta.slug, code])
)

const defaultMeta = {
  slug: 'subject',
  name: 'විෂයය',
  description: 'විෂය අධ්‍යයනය',
  color: 'from-sky-500 to-blue-600',
  icon: '📘',
}

export const getSubjectMetaByCode = (code) => subjectCatalog[code] || defaultMeta

export const enrichSubject = (subject) => {
  const meta = getSubjectMetaByCode(subject.code)

  return {
    ...subject,
    slug: meta.slug,
    icon: meta.icon,
    color: meta.color,
    name: subject.name || meta.name,
    description: subject.description || meta.description,
    routeId: subject._id || subject.id || meta.slug,
  }
}

export const fallbackSubjects = Object.entries(subjectCatalog).map(([code, meta]) => ({
  id: meta.slug,
  routeId: meta.slug,
  slug: meta.slug,
  code,
  name: meta.name,
  description: meta.description,
  color: meta.color,
  icon: meta.icon,
  paperCount: 0,
}))
