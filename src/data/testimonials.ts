import type { Localized } from './types';

/**
 * Customer testimonials — fully localized.
 * `name` stays the same across languages; `role` and `quote` are translated.
 * `rating` is out of 5. Add or edit entries freely.
 */
export type Testimonial = {
  id: string;
  name: string;
  role: Localized;
  quote: Localized;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: 'somchai',
    name: 'Somchai P.',
    role: { en: 'Coffee lover', lo: 'ຄົນຮັກກາເຟ', th: 'คนรักกาแฟ', vi: 'Người yêu cà phê', zh: '咖啡爱好者' },
    quote: {
      en: 'The atmosphere is so warm and elegant. Their signature brew is the best coffee I have had in Vientiane — I come back every week.',
      lo: 'ບັນຍາກາດອົບອຸ່ນ ແລະ ຫຼູຫຼາຫຼາຍ. ກາເຟສູດພິເສດແມ່ນດີທີ່ສຸດທີ່ຂ້ອຍເຄີຍດື່ມໃນວຽງຈັນ — ຂ້ອຍກັບມາທຸກອາທິດ.',
      th: 'บรรยากาศอบอุ่นและหรูหรามาก กาแฟสูตรพิเศษอร่อยที่สุดที่ฉันเคยดื่มในเวียงจันทน์ — ฉันกลับมาทุกสัปดาห์',
      vi: 'Không gian rất ấm cúng và sang trọng. Cà phê đặc trưng ngon nhất tôi từng uống ở Viêng Chăn — tuần nào tôi cũng quay lại.',
      zh: '氛围温馨又优雅。他们的招牌咖啡是我在万象喝过最好的——我每周都来。',
    },
    rating: 5,
  },
  {
    id: 'mai',
    name: 'Mai L.',
    role: { en: 'Regular guest', lo: 'ລູກຄ້າປະຈຳ', th: 'ลูกค้าประจำ', vi: 'Khách quen', zh: '常客' },
    quote: {
      en: 'Perfect place for brunch with family. The waffles and matcha latte are divine, and the staff treat you like home.',
      lo: 'ບ່ອນທີ່ສົມບູນແບບສຳລັບບຣັນຊ໌ກັບຄອບຄົວ. ວາຟເຟິນ ແລະ ມັດຈະລາເຕ້ແຊບຫຼາຍ ແລະ ພະນັກງານເບິ່ງແຍງເຮົາຄືຢູ່ບ້ານ.',
      th: 'สถานที่เหมาะสำหรับบรันช์กับครอบครัว วาฟเฟิลและมัทฉะลาเต้อร่อยมาก พนักงานดูแลเหมือนอยู่บ้าน',
      vi: 'Nơi hoàn hảo để dùng brunch cùng gia đình. Bánh waffle và matcha latte tuyệt vời, nhân viên đối đãi như người nhà.',
      zh: '和家人吃早午餐的完美之地。华夫饼和抹茶拿铁美味极了，店员让人宾至如归。',
    },
    rating: 5,
  },
  {
    id: 'daniel',
    name: 'Daniel K.',
    role: { en: 'Visitor', lo: 'ນັກທ່ອງທ່ຽວ', th: 'นักท่องเที่ยว', vi: 'Du khách', zh: '游客' },
    quote: {
      en: 'A hidden gem with a timeless, classic feel. Beautiful interior, delicious food, and lovely presentation. Highly recommended!',
      lo: 'ສະຖານທີ່ລັບທີ່ມີຄວາມຮູ້ສຶກຄລາສສິກເໜືອການເວລາ. ພາຍໃນສວຍງາມ ອາຫານແຊບ ແລະ ການຈັດແຕ່ງໜ້າຮັກ. ແນະນຳຢ່າງຍິ່ງ!',
      th: 'ร้านลับที่ให้ความรู้สึกคลาสสิกเหนือกาลเวลา ตกแต่งสวยงาม อาหารอร่อย จัดเสิร์ฟน่ารัก แนะนำเลย!',
      vi: 'Một viên ngọc ẩn với cảm giác cổ điển vượt thời gian. Nội thất đẹp, món ăn ngon, trình bày đáng yêu. Rất đáng để thử!',
      zh: '一处充满永恒经典气质的隐藏宝地。装潢精美、美食可口、摆盘精致。强烈推荐！',
    },
    rating: 5,
  },
];
