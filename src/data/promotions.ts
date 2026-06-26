import type { Localized } from './types';

/**
 * Promotions / seasonal offers — fully localized.
 * `validUntil` is a placeholder date string; update or set to '' to hide.
 */
export type Promotion = {
  id: string;
  title: Localized;
  desc: Localized;
  validUntil: string; // placeholder, e.g. '31 Dec 2026'
  image: string;
  ctaUrl?: string;
};

export const promotions: Promotion[] = [
  {
    id: 'morning-coffee',
    title: {
      en: 'Morning Coffee Ritual',
      lo: 'ໂປຣໂມຊັ່ນກາເຟຍາມເຊົ້າ',
      th: 'โปรกาแฟยามเช้า',
      vi: 'Ưu đãi cà phê buổi sáng',
      zh: '晨间咖啡优惠',
    },
    desc: {
      en: 'Enjoy 15% off all coffee from 7:00 to 10:00 every morning.',
      lo: 'ຫຼຸດ 15% ສຳລັບກາເຟທຸກຊະນິດ ເວລາ 7:00–10:00 ທຸກເຊົ້າ.',
      th: 'รับส่วนลด 15% สำหรับกาแฟทุกชนิด เวลา 7:00–10:00 ทุกเช้า.',
      vi: 'Giảm 15% mọi loại cà phê từ 7:00 đến 10:00 mỗi sáng.',
      zh: '每天早上 7:00 至 10:00，所有咖啡享 85 折。',
    },
    validUntil: '31 Dec 2026', // placeholder
    image: '/images/Sythan/drinks/coffee2.jpg',
  },
  {
    id: 'weekend-brunch',
    title: {
      en: 'Weekend Brunch Set',
      lo: 'ຊຸດບຣັນຊ໌ທ້າຍອາທິດ',
      th: 'เซ็ตบรันช์สุดสัปดาห์',
      vi: 'Set brunch cuối tuần',
      zh: '周末早午餐套餐',
    },
    desc: {
      en: 'A special brunch set with a complimentary signature drink.',
      lo: 'ຊຸດບຣັນຊ໌ພິເສດ ແຖມເຄື່ອງດື່ມຊິກເນເຈີ.',
      th: 'เซ็ตบรันช์พิเศษ พร้อมเครื่องดื่มซิกเนเจอร์ฟรี.',
      vi: 'Set brunch đặc biệt kèm một thức uống đặc trưng miễn phí.',
      zh: '特别早午餐套餐，赠送一杯招牌饮品。',
    },
    validUntil: '31 Dec 2026', // placeholder
    image: '/images/Sythan/foods/dinningset.jpg',
  },
  {
    id: 'sweet-hour',
    title: {
      en: 'Sweet Hour Dessert Deal',
      lo: 'ໂປຣໂມຊັ່ນຂອງຫວານ',
      th: 'โปรของหวานชั่วโมงหวาน',
      vi: 'Giờ vàng tráng miệng',
      zh: '甜蜜时光甜点优惠',
    },
    desc: {
      en: 'Buy one dessert, get the second at half price, 2:00 to 5:00 PM.',
      lo: 'ຊື້ຂອງຫວານ 1 ຈານ ຈານທີ 2 ຫຼຸດເຄິ່ງລາຄາ ເວລາ 14:00–17:00.',
      th: 'ซื้อของหวาน 1 จาน จานที่ 2 ลดครึ่งราคา เวลา 14:00–17:00.',
      vi: 'Mua một món tráng miệng, món thứ hai giảm nửa giá, 14:00–17:00.',
      zh: '下午 2:00 至 5:00，甜点买一份第二份半价。',
    },
    validUntil: '31 Dec 2026', // placeholder
    image: '/images/Sythan/sweets/wafle03.jpg',
  },
];
