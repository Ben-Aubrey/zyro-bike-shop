import { bikes, stories, faqs } from './data'

const flatten = (value) => (Array.isArray(value) ? value.flat().join(' ') : String(value))

const entry = (id, type, title, detail, path, parts) => ({
  id,
  type,
  title,
  detail,
  path,
  text: parts.map(flatten).join(' ').toLowerCase(),
})

export const searchIndex = [
  ...bikes.map((bike) =>
    entry(
      `bike-${bike.id}`,
      'Bike',
      bike.name,
      `${bike.series} — ${bike.price}`,
      `/bikes/${bike.id}`,
      [
        bike.name,
        bike.series,
        bike.year,
        bike.price,
        bike.tag,
        bike.tagline,
        bike.copy,
        bike.highlights,
        bike.specs,
        bike.colors.map((color) => color.name),
      ],
    ),
  ),
  ...stories.map((story) =>
    entry(
      `story-${story.id}`,
      'Journal',
      story.title,
      `${story.category} — ${story.readTime}`,
      '/inspiration',
      [story.title, story.category, story.date, story.excerpt, story.body],
    ),
  ),
  ...faqs.map(([question, answer], index) =>
    entry(`faq-${index}`, 'FAQ', question, 'Answer at the workshop page', '/contact', [
      question,
      answer,
    ]),
  ),
]

export function searchSite(query, limit = 8) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return searchIndex
    .filter((item) => words.every((word) => item.text.includes(word)))
    .slice(0, limit)
}
