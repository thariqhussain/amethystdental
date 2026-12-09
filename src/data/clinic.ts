// Everything the client may want to edit lives in src/data. No code changes needed for copy, contacts or reviews.

export const clinic = {
  name: 'Amethyst Dental & Aesthetics',
  doctor: 'Dr. Suvetha Venugopal',
  district: 'Kovilambakkam, Chennai',
  address: 'Plot A, 3B1, 200 Feet Radial Rd, beside Fortune Towers, Ganapathy Nagar, Kovilambakkam, Chennai, Tamil Nadu 600129',
  phone: '+91 93845 12304',
  phoneHref: 'tel:+919384512304',
  whatsapp: '919384512304', // wa.me number, no plus sign
  email: 'info@amethystdental.com',
  // Leave empty to hide the icon. Old site linked these to "#", so the real URLs are still needed from the client.
  facebook: '',
  instagram: '',
  // Real Google review link goes here once the client shares it.
  googleReviews: '',
}

export const mapSrc =
  'https://maps.google.com/maps?q=' + encodeURIComponent(clinic.address) + '&output=embed'
export const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(clinic.address)

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'contact', label: 'Contact' },
]

export const heroWords = ['Dental implants', 'Invisalign & braces', 'Root canal care', 'Gentle cleanings', 'Wisdom tooth removal']

/**
 * The old site showed 0+ / 0% counters. These are facts taken from the site itself, so nothing is invented.
 * Swap in the clinic's real numbers (years, patients treated) once the client confirms them.
 */
export const stats = [
  { value: 8, suffix: '', label: 'Treatments we offer' },
  { value: 12, suffix: '', label: 'Services you can book online' },
  { value: 3, suffix: '', label: 'Steps to book a visit' },
]

export const aboutPoints = [
  {
    title: 'Care for the whole family',
    text: 'From a child’s first check-up to a grandparent’s implants, every visit is planned around the person in the chair.',
  },
  {
    title: 'Invisalign and implants',
    text: 'Straighter smiles and fixed replacements for missing teeth, explained clearly before any treatment starts.',
  },
  {
    title: 'Root canal, done comfortably',
    text: 'We work to save the natural tooth wherever it can be saved, and keep you comfortable while we do.',
  },
]

export const doctorBio = [
  'Dr. Suvetha Venugopal leads Amethyst Dental & Aesthetics with a passion for personalised, high-quality dental care.',
  'She combines advanced techniques with a patient-first approach, so every visit is comfortable and effective.',
  'Whether you want to enhance your smile or deal with a dental problem, Dr. Suvetha is here to give expert care that fits your needs.',
]
