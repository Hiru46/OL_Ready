const basePaperPath = '/papers/maths-2023-2024-si'
const sourcePdf = `${basePaperPath}/20232024-OL-Mathematics-Past-Paper-in-Sinhala-Medium.pdf`

const buildPages = (pageNumbers) =>
  pageNumbers.map((pageNumber) => ({
    pageNumber,
    imageUrl: `${basePaperPath}/page-${String(pageNumber).padStart(2, '0')}.png`,
  }))

const buildAnswers = (prefix, start, end, config = {}) =>
  Array.from({ length: end - start + 1 }, (_, index) => {
    const questionNumber = start + index

    return {
      id: `${prefix}-${questionNumber}`,
      label: `${questionNumber}`,
      multiline: Boolean(config.multiline),
      minRows: config.multiline ? config.minRows || 4 : 1,
      sectionTitle: config.sectionTitle || '',
    }
  })

export const localPaperConfigs = {
  'maths-2023-2024-si-paper-1': {
    id: 'maths-2023-2024-si-paper-1',
    subjectName: 'ගණිතය',
    titleSi: '2023(2024) ගණිතය ප්‍රශ්න පත්‍රය I',
    titleEn: '2023(2024) Mathematics Paper I',
    paperCode: '32/S-I',
    year: 2023,
    durationMinutes: 120,
    totalMarks: 100,
    pdfUrl: sourcePdf,
    summarySi:
      'A කොටසෙහි ප්‍රශ්න 1 සිට 25 දක්වා කෙටි පිළිතුරු සහ B කොටසෙහි ප්‍රශ්න 1 සිට 5 දක්වා විස්තරාත්මක පිළිතුරු සදහා සකස් කර ඇත.',
    sections: [
      {
        id: 'instructions',
        title: 'උපදෙස්',
        description: 'මුල් උපදෙස් පිටුව',
        pages: buildPages([1]),
        answers: [],
      },
      {
        id: 'section-a',
        title: 'A කොටස',
        description: 'ප්‍රශ්න 1 - 25',
        pages: buildPages([2, 3, 4, 5]),
        answers: buildAnswers('A', 1, 25, { sectionTitle: 'A කොටස' }),
      },
      {
        id: 'section-b',
        title: 'B කොටස',
        description: 'ප්‍රශ්න 1 - 5',
        pages: buildPages([6, 7, 8]),
        answers: buildAnswers('B', 1, 5, {
          multiline: true,
          minRows: 4,
          sectionTitle: 'B කොටස',
        }),
      },
    ],
  },
  'maths-2023-2024-si-paper-2': {
    id: 'maths-2023-2024-si-paper-2',
    subjectName: 'ගණිතය',
    titleSi: '2023(2024) ගණිතය ප්‍රශ්න පත්‍රය II',
    titleEn: '2023(2024) Mathematics Paper II',
    paperCode: '32/S-II',
    year: 2023,
    durationMinutes: 180,
    totalMarks: 100,
    pdfUrl: sourcePdf,
    summarySi:
      'ප්‍රශ්න 1 සිට 12 දක්වා සියලුම විස්තරාත්මක ප්‍රශ්න සඳහා පිළිතුරු ලියීමට මෙම පිටුව භාවිතා කළ හැක.',
    sections: [
      {
        id: 'section-1',
        title: 'ප්‍රශ්න 1 - 6',
        description: 'පිටු 1 - 2',
        pages: buildPages([9, 10]),
        answers: buildAnswers('P2', 1, 6, {
          multiline: true,
          minRows: 4,
          sectionTitle: 'ප්‍රශ්න 1 - 6',
        }),
      },
      {
        id: 'section-2',
        title: 'ප්‍රශ්න 7 - 12',
        description: 'පිටු 3 - 4',
        pages: buildPages([11, 12]),
        answers: buildAnswers('P2', 7, 12, {
          multiline: true,
          minRows: 4,
          sectionTitle: 'ප්‍රශ්න 7 - 12',
        }),
      },
    ],
  },
}

export const localPaperList = Object.values(localPaperConfigs)

export const getLocalPaperById = (paperId) => localPaperConfigs[paperId] || null
