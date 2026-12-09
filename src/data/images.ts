// All pictures come from the client's existing site. To host them locally, run `npm run fetch-images`
// and change BASE to '/images/'. Nothing else in the code needs to change.
const BASE = 'https://amethystdental.com/wp-content/uploads/2025/11/'

export const img = {
  logo: BASE + '6749438ab64cb31f2b8597b5.jpg',
  mark: BASE + '67494703175ea8a48eb425f2.png',
  hero: BASE + '87545869.webp',
  doctor: BASE + '675fcdce422bf04111201cc9Untitleddesign68.jpg',
  reception: BASE + '2025-05-09.webp',
  cleaning: BASE + 'a1.webp',
  filling: BASE + 'a2.webp',
  inlay: BASE + 'a3.webp',
  breath: BASE + 'a4.webp',
  wisdom: BASE + 'a5.webp',
  rootCanal: BASE + 'a6.webp',
  implant: BASE + 'a7.webp',
  invisalign: BASE + 'a8.webp',
}

export const imageFiles = Object.values(img)
