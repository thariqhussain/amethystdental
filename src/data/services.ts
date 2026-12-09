import { img } from './images'

export type Category = 'Preventive' | 'Restorative' | 'Smile & Alignment' | 'Surgery'

export interface Service {
  id: string
  title: string
  category: Category
  image: string
  short: string
  long: string
  steps: string[]
}

export const categories: Array<'All' | Category> = ['All', 'Preventive', 'Restorative', 'Smile & Alignment', 'Surgery']

export const services: Service[] = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    category: 'Restorative',
    image: img.rootCanal,
    short: 'Save a tooth that is damaged or dying from decay, and restore it with a crown.',
    long: 'A root canal treats the inside of a tooth that has been damaged by deep decay or infection. The infected tissue is removed, the canal is cleaned and sealed, and the tooth is rebuilt, usually with a crown, so you can keep your natural tooth.',
    steps: ['Examination and X-ray', 'Cleaning and sealing the canal', 'Crown or restoration to protect the tooth'],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    category: 'Surgery',
    image: img.implant,
    short: 'The simplest way to replace missing teeth: single, multiple or full-arch.',
    long: 'A dental implant replaces the root of a missing tooth and carries a natural-looking crown on top. Implants can replace a single tooth, several teeth, or support a full set, and they are built to look, feel and work like your own.',
    steps: ['Consultation and planning', 'Implant placement', 'Crown fitted once the implant has healed'],
  },
  {
    id: 'braces-invisalign',
    title: 'Braces & Invisalign',
    category: 'Smile & Alignment',
    image: img.invisalign,
    short: 'Straighten your teeth so they look and work better, with braces or clear aligners.',
    long: 'Orthodontic treatment moves teeth into a better position so they look good and bite together properly. We offer traditional braces and Invisalign clear aligners, so you can choose what suits your smile and your routine.',
    steps: ['Smile assessment and records', 'A treatment plan you can review', 'Regular visits until your teeth are in place'],
  },
  {
    id: 'cleaning',
    title: 'Professional Teeth Cleaning',
    category: 'Preventive',
    image: img.cleaning,
    short: 'Keep your teeth and gums clean and healthy with a thorough professional clean.',
    long: 'A professional cleaning removes plaque and tartar that brushing at home cannot reach. Regular cleanings help protect your gums, freshen your breath and catch small problems before they grow.',
    steps: ['Check of teeth and gums', 'Scaling and polishing', 'Advice for home care'],
  },
  {
    id: 'filling',
    title: 'Dental Filling',
    category: 'Restorative',
    image: img.filling,
    short: 'A standard, quick procedure that restores a tooth damaged by a cavity.',
    long: 'A filling repairs a tooth that has been damaged by decay. The decayed part is removed and the space is filled, which stops the cavity spreading and restores the tooth’s shape and strength.',
    steps: ['Numbing and removing the decay', 'Placing the filling', 'Shaping and polishing for a comfortable bite'],
  },
  {
    id: 'inlays-onlays',
    title: 'Porcelain Inlays / Onlays',
    category: 'Restorative',
    image: img.inlay,
    short: 'Individually made, tooth-coloured alternatives to amalgam fillings.',
    long: 'Porcelain inlays and onlays are made to fit your tooth precisely and match its colour. They are a durable, natural-looking alternative to amalgam or standard tooth-coloured fillings, especially for larger repairs.',
    steps: ['Preparing the tooth and taking a precise impression', 'Making the inlay or onlay to fit', 'Bonding it in place and checking your bite'],
  },
  {
    id: 'bad-breath',
    title: 'Bad Breath Treatment',
    category: 'Preventive',
    image: img.breath,
    short: 'If you often worry about your breath, we find the cause and treat it.',
    long: 'Persistent bad breath, known as halitosis, often has a cause that can be treated, such as gum disease, plaque or decay. We look for the cause first, then treat it and show you how to keep your breath fresh.',
    steps: ['Finding the cause', 'Treating gums, plaque or decay', 'A routine you can keep up at home'],
  },
  {
    id: 'wisdom-tooth',
    title: 'Wisdom Tooth Removal',
    category: 'Surgery',
    image: img.wisdom,
    short: 'Careful removal of wisdom teeth that are painful, infected or impacted.',
    long: 'Wisdom teeth sometimes grow in at an angle or do not have room to come through, which can cause pain, swelling or infection. When that happens, removing them protects the teeth around them and relieves the discomfort.',
    steps: ['X-ray and assessment', 'Removal with local anaesthetic', 'Aftercare advice to help you heal'],
  },
]

// Everything a patient can pick in the booking form: the 8 treatments plus the care options the old form already offered.
export const bookableServices = [
  ...services.map((s) => s.title),
  'Kids Dentistry',
  'Cosmetic Dentistry',
  'Teeth Grinding & Night Guards',
  'General Dentistry',
]
