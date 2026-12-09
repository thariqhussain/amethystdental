export interface Review {
  quote: string
  name: string
  detail: string
}

/**
 * The old site's testimonials were template text about a programmer and a newsletter tool.
 * These three are placeholders so the layout can be reviewed. Replace them with real Google reviews
 * (with the patients' permission), then set SAMPLE_REVIEWS to false to remove the badge.
 */
export const SAMPLE_REVIEWS = true

export const reviews: Review[] = [
  {
    quote: 'Replace this with a real patient review about their visit: what was done, and how it felt.',
    name: 'Patient name',
    detail: 'Treatment, Kovilambakkam',
  },
  {
    quote: 'Reviews copied from Google build more trust than any copy we write, so use the patient’s own words.',
    name: 'Patient name',
    detail: 'Treatment, Chennai',
  },
  {
    quote: 'Three to six short reviews is plenty. Each one should name a treatment.',
    name: 'Patient name',
    detail: 'Treatment, Chennai',
  },
]
