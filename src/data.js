const CDN = 'https://lovedepot.com/cdn/shop/files'
const img = (f, w = 800) => `${CDN}/${f}${f.includes('?') ? '&' : '?'}width=${w}`

export const marquee = [
  '100% Discreet Delivery — Always',
  "India's Most Trusted Shop for Sex Toys & Wellness",
  'Easy UPI & EMI Payment Options',
  'No Branding. No Product Names. No Hints.',
]

export const heroSlides = [
  {
    id: 'begin',
    alt: 'Where to begin',
    desktop: img('Desktop_banner3.jpg?v=1788256221', 1920),
    mobile: img('Mobile_banner3.jpg?v=1788256255', 1000),
  },
  {
    id: 'rocker',
    alt: 'Skore Rocker',
    desktop: img('Desktop_banner2.jpg?v=1788256063', 1920),
    mobile: img('Mobile_banner_2.jpg?v=1788256102', 1000),
  },
]

export const categories = [
  { name: 'For Her', slug: 'for-her', image: img('For_Her-1.png?v=1779459241', 600) },
  { name: 'For Him', slug: 'for-him', image: img('For_Him-new-1.png?v=1779459203', 600) },
  { name: 'For Couples', slug: 'for-couples', image: img('For_Couples-1.png?v=1779459272', 600) },
  { name: 'Essentials', slug: 'essentials', image: img('Essentials-1.png?v=1779459315', 600) },
]

export const tabs = [
  { id: 'best-seller', name: 'Best Sellers' },
  { id: 'for-her', name: 'For Her' },
  { id: 'for-him', name: 'For Him' },
  { id: 'for-couples', name: 'For Couples' },
  { id: 'essentials', name: 'Essentials' },
]

export const products = [
  {
    id: 'rocker',
    name: 'Skore Rocker',
    vendor: 'Skore',
    desc: "India's First Dual Action Stroker with Suction and Vibration",
    price: 5400,
    compare: 6000,
    off: 10,
    rating: '4.3',
    image: img('Rocker_GIF.gif?v=1784117044', 500),
    hover: img('Skore_Rocker_Massager.webp?v=1773728110', 800),
    tags: ['best-seller', 'for-him'],
  },
  {
    id: 'maestro',
    name: 'MsChief Maestro',
    vendor: 'MsChief',
    desc: 'Hybrid thrusting vibrator that feels real',
    price: 4999,
    compare: 6070,
    off: 18,
    rating: '5.0',
    image: img('MsChief_Maestro_Thrusting_GIF.gif?v=1771997453', 800),
    hover: img('M1.webp?v=1771997453', 800),
    tags: ['best-seller', 'for-her', 'for-couples'],
  },
  {
    id: 'rocker-pro',
    name: 'Skore Rocker Pro',
    vendor: 'Skore',
    desc: 'Thrusting 5-function stroker with heating and suction',
    price: 8199,
    off: 0,
    rating: '4.5',
    image: img('preview_images/a7874d4402664dc6ad2cd98f5786a5f7.thumbnail.0000000000.jpg?v=1797403848', 600),
    hover: img('RockerProPDP-1.png?v=1791888468', 600),
    tags: ['best-seller', 'for-him'],
  },
  {
    id: 'priti',
    name: 'Priti',
    vendor: 'Honey Play Box',
    desc: 'Handheld rotating penis stimulator for intense head game',
    price: 4265,
    compare: 6093,
    off: 30,
    rating: '4.5',
    image: img('Lovedepot.com_Honey_Play_Box_Priti.webp?v=1773409717', 600),
    hover: img('P1.webp?v=1779706203', 800),
    tags: ['best-seller', 'for-her'],
  },
  {
    id: 'snug',
    name: 'Skore Snug',
    vendor: 'Skore',
    desc: 'Self-lubricating suction stroker, just add water',
    price: 1499,
    off: 0,
    rating: '4.9',
    image: img('Snug1.png?v=1791888179', 800),
    hover: img('preview_images/44106777280f4c9d82e1abb66d008cd9.thumbnail.0000000000.jpg?v=1791888312', 800),
    tags: ['best-seller', 'for-him', 'essentials'],
  },
  {
    id: 'crescendo',
    name: 'MsChief Crescendo',
    vendor: 'MsChief',
    desc: "India's first rabbit vibrator for deep, toe-curling pleasure",
    price: 1850,
    compare: 3548,
    off: 48,
    rating: '4.5',
    image: img('Crescendo_-_Final_1.gif?v=1768892072', 400),
    hover: img('Mschief_Crescendo_Rabbit_Massager.webp?v=1773319474', 800),
    tags: ['best-seller', 'for-her', 'for-couples'],
  },
  {
    id: 'tremor',
    name: 'Skore Tremor',
    vendor: 'Skore',
    desc: "Dual-motor remote control couple's vibrating ring with ball strap",
    price: 1645,
    off: 45,
    rating: '4.5',
    image: img('tremor_clean.webp?v=1794984156', 800),
    hover: img('skore-tremor-cock-ring-vibration-points-animation.webp?v=1774859920', 500),
    tags: ['best-seller', 'for-couples', 'essentials'],
  },
]

export const brands = [
  { name: 'Skore', slug: 'skore', image: img('3_911b28d5-d567-4208-9001-93c88c61bfd4.png?v=1779871141', 500) },
  { name: 'MsChief', slug: 'mschief', image: img('4_dd374829-aff7-46bf-9db2-e36eba875aa3.png?v=1779871141', 500) },
  { name: 'Womanizer', slug: 'womanizer', image: img('5_c7f51233-e110-4009-8288-6de918b84d2b.png?v=1779871141', 500) },
  { name: 'Satisfyer', slug: 'satisfyer', image: img('2_7524e937-ce88-45cf-86db-80dd7792f767.png?v=1779871141', 500) },
  { name: 'Iroha', slug: 'iroha', image: img('6_8b271ed1-94ce-45d6-901f-63bfb08d2fd5.png?v=1779871141', 500) },
  { name: 'plusOne', slug: 'plusone', image: img('7_84ec982b-f3b6-43c9-87c9-c655cc68790d.png?v=1779871141', 500) },
  { name: 'Je Joue', slug: 'je-joue', image: img('1_c1921210-a0d9-40b8-80bd-79fb661147d1.png?v=1779871141', 500) },
]

export const priceCards = [
  { id: '1999', alt: 'Shop under 1999', image: img('Shop_By_Price_Card-1_de814f86-7567-4bb1-9e30-6c96ba3fe572.png?v=1780315340', 800) },
  { id: '2999', alt: 'Shop under 2999', image: img('Shop_By_Price_Card-02.png?v=1779686208', 800) },
  { id: '5999', alt: 'Shop under 5999', image: img('Shop_By_Price_Card-03.png?v=1779686251', 800) },
  { id: '999', alt: 'Shop under 999', image: img('9_9991.png?v=1779686772', 800) },
  { id: 'luxe', alt: 'Luxe collection', image: img('LUXE01.png?v=1779686301', 800) },
]

export const storyBanner = {
  desktop: img('Love-Depot-our-story.png?v=1781856818', 1920),
  mobile: img('love_depot_who_are_we_1080x1620_b56e55d0-1629-49a9-b2f0-1ffc72000615.jpg?v=1781103630', 1000),
}

export const discreetImg = img('Image_2_84fba999-928b-42c6-bd36-ae7747bd803a.png?v=1772443906', 810)

export const press = [
  {
    source: 'ET HealthWorld',
    text: 'Loved stocks its racks with internationally celebrated brands such as plusOne, Love Honey, We-Vibe, Je Joue, Satisfyer, as well TTK Healthcare’s own brands.',
  },
  {
    source: 'Hindustan Times',
    text: 'See toys as an ally, not competition. Think of them as backup dancers — they’re just here to add some extra flair and make sure the show is a smash hit.',
  },
  {
    source: 'Storyboard18',
    text: 'An Indian Independence-era company is changing the sexual pleasure products category.',
  },
  {
    source: 'The Established',
    text: 'Loved firmly advocates for everyone’s right to indulge in love and pleasure, whether experienced through self-love or in partnership with others.',
  },
  {
    source: 'ADGULLY',
    text: 'Loved is a game-changer when it comes to pleasure — be it talking about it, normalizing it, changing perceptions and even making it accessible to all.',
  },
  {
    source: 'iDiva',
    text: 'Just when we thought it couldn’t get better, Loved managed to surprise us.',
  },
]

export const reviews = [
  { name: 'Sachin', text: 'This product is very good for solo also as different vibrations controlled by remote.' },
  { name: 'Anonymous', text: 'It is amazing! Very easy to operate and manage. The best available in the market right now.' },
  { name: 'Sarangav', text: 'I had a really good experience shopping with Loved. The product was offered at a great price and truly felt value for money. Delivery was surprisingly fast, and everything was handled smoothly from ordering to receiving the package.' },
  { name: 'Sensei', text: 'Packaging was discrete yet good and safe. The product was delivered surprisingly quick.' },
  { name: 'Riya21', text: 'Oo where do I even start because it’s best product I have ever invested my money into. The thrusts are powerful and the vibrations are really strong. I reach my peak in a matter of time with the help of this product!' },
  { name: 'Lt', text: 'Exceeded my expectations! High quality, does exactly what it promises, and totally worth the price. Best battery life and the stroking feature is great. The packaging was discreet. Thank you Loved' },
  { name: 'Sunny', text: 'Really happy with the product and service. I used to hesitate buying it from a shop, but the online option has made it so much easier and comfortable for me. Great quality, discreet packaging, and smooth delivery. Highly recommended!' },
  { name: 'Noor', text: 'Both the JOI G-Spot Vibe and Clit Licker are out of the world quality products and real value for money. It provides a real ecstatic experience.' },
]
