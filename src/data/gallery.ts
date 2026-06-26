import type { Localized } from './types';

/**
 * Gallery data. Each photo belongs to a category id (see `galleryCategories`).
 * To add photos: drop files in /public/images and append entries here.
 */
export type GalleryCategoryId =
  | 'interior'
  | 'drinks'
  | 'food'
  | 'bakery'
  | 'events'
  | 'customers';

export const galleryCategories: { id: GalleryCategoryId; label: Localized }[] = [
  {
    id: 'interior',
    label: { en: 'Cafe Interior', lo: 'ພາຍໃນຮ້ານ', th: 'ภายในร้าน', vi: 'Không gian quán', zh: '咖啡馆内部' },
  },
  {
    id: 'drinks',
    label: { en: 'Coffee & Drinks', lo: 'ກາເຟ ແລະ ເຄື່ອງດື່ມ', th: 'กาแฟและเครื่องดื่ม', vi: 'Cà phê & Đồ uống', zh: '咖啡与饮品' },
  },
  {
    id: 'food',
    label: { en: 'Food', lo: 'ອາຫານ', th: 'อาหาร', vi: 'Món ăn', zh: '美食' },
  },
  {
    id: 'bakery',
    label: { en: 'Bakery', lo: 'ເບເກີຣີ້', th: 'เบเกอรี่', vi: 'Bánh', zh: '烘焙' },
  },
  {
    id: 'events',
    label: { en: 'Events', lo: 'ກິດຈະກຳ', th: 'อีเวนต์', vi: 'Sự kiện', zh: '活动' },
  },
  {
    id: 'customers',
    label: { en: 'Customers', lo: 'ລູກຄ້າ', th: 'ลูกค้า', vi: 'Khách hàng', zh: '顾客' },
  },
];

export type GalleryPhoto = {
  src: string;
  category: GalleryCategoryId;
  alt: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  // Interior
  { src: '/images/Sythan/decor/dinningarea01.jpg', category: 'interior', alt: 'Dining area' },
  { src: '/images/Sythan/decor/dinningarea02.jpg', category: 'interior', alt: 'Dining area' },
  { src: '/images/Sythan/decor/dinningarea03.jpg', category: 'interior', alt: 'Dining area' },
  { src: '/images/Sythan/decor/dinningarea04.jpg', category: 'interior', alt: 'Dining area' },
  { src: '/images/Sythan/decor/outdoor.jpg', category: 'interior', alt: 'Outdoor seating' },
  { src: '/images/Sythan/decor/readingroom.jpg', category: 'interior', alt: 'Reading room' },
  { src: '/images/Sythan/decor/meetingroom.jpg', category: 'interior', alt: 'Meeting room' },
  { src: '/images/Sythan/decor/room2.jpg', category: 'interior', alt: 'Lounge area' },
  { src: '/images/Sythan/decor/night.jpg', category: 'interior', alt: 'Cafe at night' },
  // Drinks
  { src: '/images/Sythan/drinks/coffee1.jpg', category: 'drinks', alt: 'Coffee' },
  { src: '/images/Sythan/drinks/coffee2.jpg', category: 'drinks', alt: 'Coffee' },
  { src: '/images/Sythan/drinks/coffee3.jpg', category: 'drinks', alt: 'Coffee' },
  { src: '/images/Sythan/drinks/coffee4.jpg', category: 'drinks', alt: 'Coffee' },
  { src: '/images/Sythan/drinks/icelata.jpg', category: 'drinks', alt: 'Iced latte' },
  { src: '/images/Sythan/drinks/smoothy1.jpg', category: 'drinks', alt: 'Smoothie' },
  { src: '/images/Sythan/drinks/smoothy2.jpg', category: 'drinks', alt: 'Smoothie' },
  { src: '/images/Sythan/drinks/smoothycollection.jpg', category: 'drinks', alt: 'Smoothie collection' },
  // Food
  { src: '/images/Sythan/foods/salmonsteak.jpg', category: 'food', alt: 'Salmon steak' },
  { src: '/images/Sythan/foods/salmonsteak2.jpg', category: 'food', alt: 'Salmon steak' },
  { src: '/images/Sythan/foods/passta.jpg', category: 'food', alt: 'Pasta' },
  { src: '/images/Sythan/foods/passta4.jpg', category: 'food', alt: 'Pasta' },
  { src: '/images/Sythan/foods/teriyakichicken.jpg', category: 'food', alt: 'Teriyaki chicken' },
  { src: '/images/Sythan/foods/ricewithbbq.jpg', category: 'food', alt: 'BBQ beef with rice' },
  { src: '/images/Sythan/foods/burger.jpg', category: 'food', alt: 'Burger' },
  { src: '/images/Sythan/foods/grill01.jpg', category: 'food', alt: 'Grilled dish' },
  { src: '/images/Sythan/foods/salad01.jpg', category: 'food', alt: 'Salad' },
  { src: '/images/Sythan/foods/papayasalad.jpg', category: 'food', alt: 'Papaya salad' },
  { src: '/images/Sythan/foods/laosausage.jpg', category: 'food', alt: 'Lao sausage' },
  { src: '/images/Sythan/foods/fishchip.jpg', category: 'food', alt: 'Fish and chips' },
  // Bakery
  { src: '/images/Sythan/sweets/wafle01.jpg', category: 'bakery', alt: 'Waffle' },
  { src: '/images/Sythan/sweets/wafle02.jpg', category: 'bakery', alt: 'Waffle' },
  { src: '/images/Sythan/sweets/wafle03.jpg', category: 'bakery', alt: 'Waffle' },
  { src: '/images/Sythan/sweets/wafle04.jpg', category: 'bakery', alt: 'Waffle' },
  { src: '/images/Sythan/sweets/wafle05.jpg', category: 'bakery', alt: 'Waffle' },
  { src: '/images/Sythan/sweets/icecream.jpg', category: 'bakery', alt: 'Ice cream' },
  { src: '/images/Sythan/sweets/sweet2.jpg', category: 'bakery', alt: 'Sweet treat' },
  // Events
  { src: '/images/Sythan/foods/dinningset.jpg', category: 'events', alt: 'Event dining' },
  { src: '/images/Sythan/decor/dinningarea04.jpg', category: 'events', alt: 'Private dining' },
  { src: '/images/Sythan/decor/night.jpg', category: 'events', alt: 'Evening event' },
  // Customers
  { src: '/images/Sythan/decor/guests.jpg', category: 'customers', alt: 'Happy guests' },
  { src: '/images/Sythan/team/team.jpg', category: 'customers', alt: 'Our team' },
];
