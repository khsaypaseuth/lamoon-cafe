import type { Localized } from './types';

/**
 * Menu data — fully localized.
 * To add/replace an item: edit the arrays below. `name` & `desc` carry all 5
 * languages; `price` is a placeholder string (update with real prices).
 * `image` points to a file under /public/images.
 */
export type MenuItem = {
  id: string;
  name: Localized;
  desc: Localized;
  price: string;
  image: string;
  signature?: boolean;
};

export type MenuCategory = {
  id: string;
  title: Localized;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    title: { en: 'Coffee', lo: 'ກາເຟ', th: 'กาแฟ', vi: 'Cà phê', zh: '咖啡' },
    items: [
      {
        id: 'espresso',
        name: { en: 'Classic Espresso', lo: 'ເອສເພຣສໂຊ', th: 'เอสเพรสโซ่', vi: 'Espresso', zh: '浓缩咖啡' },
        desc: {
          en: 'A bold, velvety shot pulled from premium Lao highland beans.',
          lo: 'ກາເຟເຂັ້ມຂຸ້ນ ນຸ້ມນວນ ຈາກເມັດກາເຟພູດອຍລາວຊັ້ນດີ.',
          th: 'ช็อตเข้มข้นนุ่มละมุนจากเมล็ดกาแฟดอยลาวคุณภาพดี.',
          vi: 'Tách espresso đậm đà, mượt mà từ hạt cà phê cao nguyên Lào.',
          zh: '采用老挝高地优质咖啡豆，浓郁顺滑。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/coffee1.jpg',
        signature: true,
      },
      {
        id: 'latte',
        name: { en: 'Caffè Latte', lo: 'ກາເຟລາເຕ້', th: 'คาเฟ่ลาเต้', vi: 'Cà phê Latte', zh: '拿铁咖啡' },
        desc: {
          en: 'Smooth espresso layered with silky steamed milk.',
          lo: 'ເອສເພຣສໂຊນຸ້ມນວນ ປະສົມກັບນົມສະຕີມລະອຽດ.',
          th: 'เอสเพรสโซ่นุ่มผสมนมสตีมเนียนละมุน.',
          vi: 'Espresso mượt hòa quyện cùng sữa nóng mịn màng.',
          zh: '柔滑浓缩咖啡搭配丝滑蒸奶。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/coffee2.jpg',
      },
      {
        id: 'iced-latte',
        name: { en: 'Iced Latte', lo: 'ກາເຟລາເຕ້ເຢັນ', th: 'ลาเต้เย็น', vi: 'Latte đá', zh: '冰拿铁' },
        desc: {
          en: 'Chilled espresso and fresh milk over ice — refreshing and elegant.',
          lo: 'ກາເຟເຢັນປະສົມນົມສົດ ສົດຊື່ນ ແລະ ຫຼູຫຼາ.',
          th: 'กาแฟเย็นผสมนมสดบนน้ำแข็ง สดชื่นหรูหรา.',
          vi: 'Espresso lạnh cùng sữa tươi trên đá — tươi mát, tinh tế.',
          zh: '冰镇浓缩咖啡加鲜奶，清爽优雅。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/icelata.jpg',
      },
      {
        id: 'signature-brew',
        name: { en: 'Lamoon Signature Brew', lo: 'ກາເຟສູດພິເສດ ລະມຸນ', th: 'กาแฟสูตรพิเศษ ละมุน', vi: 'Cà phê đặc trưng Lamoon', zh: '拉蒙招牌咖啡' },
        desc: {
          en: 'Our house blend — warm, aromatic, and unforgettable.',
          lo: 'ສູດປະຈຳຮ້ານ ຫອມກິ່ນ ອົບອຸ່ນ ປະທັບໃຈ.',
          th: 'สูตรเฉพาะของร้าน หอมกรุ่น อบอุ่น น่าจดจำ.',
          vi: 'Công thức riêng của quán — ấm áp, thơm lừng, khó quên.',
          zh: '本店特调，温润芳香，令人难忘。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/coffee4.jpg',
        signature: true,
      },
    ],
  },
  {
    id: 'tea',
    title: { en: 'Tea', lo: 'ຊາ', th: 'ชา', vi: 'Trà', zh: '茶' },
    items: [
      {
        id: 'thai-tea',
        name: { en: 'Thai Milk Tea', lo: 'ຊານົມໄທ', th: 'ชานมไทย', vi: 'Trà sữa Thái', zh: '泰式奶茶' },
        desc: {
          en: 'Rich, fragrant tea with creamy condensed milk.',
          lo: 'ຊາຫອມເຂັ້ມ ປະສົມນົມຂຸ້ນຫວານ.',
          th: 'ชาหอมเข้มข้นผสมนมข้นหวานมัน.',
          vi: 'Trà thơm đậm đà cùng sữa đặc béo ngậy.',
          zh: '香浓茶香搭配香甜炼乳。',
        },
        price: '₭ xxxxxx',
        // TODO: replace with a dedicated tea photo when available
        image: '/images/Sythan/drinks/coffee3.jpg',
      },
      {
        id: 'lemon-tea',
        name: { en: 'Honey Lemon Tea', lo: 'ຊານ້ຳເຜິ້ງມະນາວ', th: 'ชามะนาวน้ำผึ้ง', vi: 'Trà chanh mật ong', zh: '蜂蜜柠檬茶' },
        desc: {
          en: 'Bright citrus and golden honey — light and soothing.',
          lo: 'ກິ່ນມະນາວສົດ ກັບນ້ຳເຜິ້ງ ເບົາສະບາຍ.',
          th: 'มะนาวสดกับน้ำผึ้งทอง สดชื่นผ่อนคลาย.',
          vi: 'Chanh tươi và mật ong vàng — nhẹ nhàng, dễ chịu.',
          zh: '清新柑橘与金黄蜂蜜，清爽舒缓。',
        },
        price: '₭ xxxxxx',
        // TODO: replace with a dedicated tea photo when available
        image: '/images/Sythan/drinks/smoothy2.jpg',
      },
    ],
  },
  {
    id: 'matcha',
    title: { en: 'Matcha', lo: 'ມັດຈະ', th: 'มัทฉะ', vi: 'Matcha', zh: '抹茶' },
    items: [
      {
        id: 'matcha-latte',
        name: { en: 'Matcha Latte', lo: 'ມັດຈະລາເຕ້', th: 'มัทฉะลาเต้', vi: 'Matcha Latte', zh: '抹茶拿铁' },
        desc: {
          en: 'Premium Japanese matcha whisked with creamy milk.',
          lo: 'ມັດຈະຍີ່ປຸ່ນຊັ້ນດີ ປະສົມນົມນຸ້ມນວນ.',
          th: 'มัทฉะญี่ปุ่นคุณภาพดีผสมนมนุ่มละมุน.',
          vi: 'Matcha Nhật cao cấp đánh cùng sữa béo.',
          zh: '日本优质抹茶搭配香浓牛奶。',
        },
        price: '₭ xxxxxx',
        // TODO: replace with a dedicated matcha photo when available
        image: '/images/Sythan/drinks/smoothy1.jpg',
        signature: true,
      },
      {
        id: 'iced-matcha',
        name: { en: 'Iced Matcha', lo: 'ມັດຈະເຢັນ', th: 'มัทฉะเย็น', vi: 'Matcha đá', zh: '冰抹茶' },
        desc: {
          en: 'Cool, earthy matcha over ice — vibrant and refreshing.',
          lo: 'ມັດຈະເຢັນ ສົດຊື່ນ ສີສັນສົດໃສ.',
          th: 'มัทฉะเย็นสดชื่น สีสันสดใส.',
          vi: 'Matcha mát lạnh trên đá — tươi mát, rực rỡ.',
          zh: '冰爽抹茶，色泽鲜亮，清新提神。',
        },
        price: '₭ xxxxxx',
        // TODO: replace with a dedicated matcha photo when available
        image: '/images/Sythan/drinks/smoothycollection.jpg',
      },
    ],
  },
  {
    id: 'smoothies',
    title: { en: 'Smoothies', lo: 'ສະມູດຕີ້', th: 'สมูทตี้', vi: 'Sinh tố', zh: '冰沙' },
    items: [
      {
        id: 'berry-smoothie',
        name: { en: 'Mixed Berry Smoothie', lo: 'ສະມູດຕີ້ເບີຣີ້', th: 'สมูทตี้เบอร์รี่', vi: 'Sinh tố dâu', zh: '混合莓果冰沙' },
        desc: {
          en: 'Blended fresh berries — sweet, tangy, and vibrant.',
          lo: 'ປັ່ນເບີຣີ້ສົດ ຫວານ ກິ່ນຫອມ ສົດໃສ.',
          th: 'เบอร์รี่สดปั่น หวานอมเปรี้ยว สดใส.',
          vi: 'Dâu tươi xay — ngọt, chua nhẹ, tươi mát.',
          zh: '新鲜莓果调制，香甜微酸，色彩缤纷。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/smoothy1.jpg',
      },
      {
        id: 'tropical-smoothie',
        name: { en: 'Tropical Smoothie', lo: 'ສະມູດຕີ້ເຂດຮ້ອນ', th: 'สมูทตี้เขตร้อน', vi: 'Sinh tố nhiệt đới', zh: '热带冰沙' },
        desc: {
          en: 'Mango, pineapple and passion fruit blended smooth.',
          lo: 'ໝາກມ່ວງ ໝາກນັດ ແລະ ເສົາວະລົດ ປັ່ນລະອຽດ.',
          th: 'มะม่วง สับปะรด เสาวรส ปั่นเนียน.',
          vi: 'Xoài, dứa và chanh dây xay mịn.',
          zh: '芒果、菠萝与百香果调制顺滑。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/drinks/smoothy2.jpg',
        signature: true,
      },
    ],
  },
  {
    id: 'bakery',
    title: { en: 'Bakery', lo: 'ເບເກີຣີ້', th: 'เบเกอรี่', vi: 'Bánh', zh: '烘焙' },
    items: [
      {
        id: 'butter-waffle',
        name: { en: 'Belgian Butter Waffle', lo: 'ວາຟເຟິນເບີ', th: 'วาฟเฟิลเบลเยียม', vi: 'Bánh waffle bơ', zh: '比利时黄油华夫饼' },
        desc: {
          en: 'Golden, crisp waffle served warm with butter and syrup.',
          lo: 'ວາຟເຟິນສີທອງ ກອບນອກນຸ້ມໃນ ກັບເບີ ແລະ ນ້ຳເຊື່ອມ.',
          th: 'วาฟเฟิลสีทองกรอบนอกนุ่มใน เสิร์ฟกับเนยและไซรัป.',
          vi: 'Bánh waffle vàng giòn, dùng nóng với bơ và siro.',
          zh: '金黄酥脆华夫饼，配黄油与糖浆温热享用。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/sweets/wafle01.jpg',
        signature: true,
      },
      {
        id: 'fruit-waffle',
        name: { en: 'Fresh Fruit Waffle', lo: 'ວາຟເຟິນໝາກໄມ້', th: 'วาฟเฟิลผลไม้สด', vi: 'Waffle trái cây', zh: '鲜果华夫饼' },
        desc: {
          en: 'Crisp waffle topped with seasonal fruit and cream.',
          lo: 'ວາຟເຟິນກອບ ໂຮຍໝາກໄມ້ຕາມລະດູ ແລະ ຄຣີມ.',
          th: 'วาฟเฟิลกรอบ ราดผลไม้ตามฤดูและครีม.',
          vi: 'Waffle giòn phủ trái cây theo mùa và kem.',
          zh: '酥脆华夫饼配时令水果与奶油。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/sweets/wafle04.jpg',
      },
    ],
  },
  {
    id: 'breakfast',
    title: { en: 'Breakfast', lo: 'ອາຫານເຊົ້າ', th: 'อาหารเช้า', vi: 'Bữa sáng', zh: '早餐' },
    items: [
      {
        id: 'breakfast-set',
        name: { en: 'Lamoon Breakfast Set', lo: 'ຊຸດອາຫານເຊົ້າ ລະມຸນ', th: 'เซ็ตอาหารเช้า ละมุน', vi: 'Set bữa sáng Lamoon', zh: '拉蒙早餐套餐' },
        desc: {
          en: 'A hearty plate to start the day with coffee and warmth.',
          lo: 'ຊຸດອາຫານເຊົ້າຄົບຄັນ ເລີ່ມມື້ໃໝ່ກັບກາເຟ.',
          th: 'จานอาหารเช้าครบครัน เริ่มวันใหม่พร้อมกาแฟ.',
          vi: 'Phần ăn sáng đầy đặn, khởi đầu ngày mới cùng cà phê.',
          zh: '丰盛的早餐拼盘，配咖啡温暖开启一天。',
        },
        price: '₭ xxxxxx',
        // TODO: replace with a dedicated breakfast photo when available
        image: '/images/Sythan/foods/dinningset.jpg',
        signature: true,
      },
      {
        id: 'salad-bowl',
        name: { en: 'Fresh Garden Salad', lo: 'ສະຫຼັດສວນ', th: 'สลัดผักสด', vi: 'Salad vườn', zh: '田园沙拉' },
        desc: {
          en: 'Crisp greens and fresh vegetables with house dressing.',
          lo: 'ຜັກສົດ ກອບ ກັບນ້ຳສະຫຼັດສູດຮ້ານ.',
          th: 'ผักสดกรอบกับน้ำสลัดสูตรร้าน.',
          vi: 'Rau xanh giòn tươi cùng sốt đặc biệt của quán.',
          zh: '爽脆蔬菜配本店特调沙拉酱。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/foods/salad01.jpg',
      },
    ],
  },
  {
    id: 'main-dishes',
    title: { en: 'Main Dishes', lo: 'ອາຫານຈານຫຼັກ', th: 'อาหารจานหลัก', vi: 'Món chính', zh: '主菜' },
    items: [
      {
        id: 'salmon-steak',
        name: { en: 'Grilled Salmon Steak', lo: 'ສະເຕັກປາແຊລມອນ', th: 'สเต็กแซลมอนย่าง', vi: 'Cá hồi áp chảo', zh: '香煎三文鱼' },
        desc: {
          en: 'Tender salmon grilled to perfection with seasonal sides.',
          lo: 'ປາແຊລມອນຍ່າງນຸ້ມ ກັບເຄື່ອງຄຽງຕາມລະດູ.',
          th: 'แซลมอนย่างนุ่มกำลังดี เสิร์ฟพร้อมเครื่องเคียง.',
          vi: 'Cá hồi nướng mềm hoàn hảo cùng món phụ theo mùa.',
          zh: '鲜嫩三文鱼煎至完美，配时令配菜。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/foods/salmonsteak.jpg',
        signature: true,
      },
      {
        id: 'pasta',
        name: { en: 'Creamy Pasta', lo: 'ພາສຕ້າຄຣີມ', th: 'พาสต้าครีม', vi: 'Mì Ý sốt kem', zh: '奶油意面' },
        desc: {
          en: 'Al dente pasta in a rich, velvety cream sauce.',
          lo: 'ພາສຕ້າເຂັ້ມ ກັບຊອດຄຣີມນຸ້ມນວນ.',
          th: 'พาสต้าเหนียวนุ่มในซอสครีมเข้มข้น.',
          vi: 'Mì Ý dai mềm trong sốt kem béo mịn.',
          zh: '弹牙意面裹浓郁顺滑奶油酱。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/foods/passta.jpg',
      },
      {
        id: 'teriyaki-chicken',
        name: { en: 'Teriyaki Chicken', lo: 'ໄກ່ເທີຣິຍາກິ', th: 'ไก่เทอริยากิ', vi: 'Gà teriyaki', zh: '照烧鸡' },
        desc: {
          en: 'Juicy chicken glazed in sweet-savory teriyaki sauce.',
          lo: 'ໄກ່ນຸ້ມ ເຄືອບຊອດເທີຣິຍາກິ ຫວານເຄັມ.',
          th: 'ไก่ชุ่มฉ่ำเคลือบซอสเทอริยากิหวานเค็ม.',
          vi: 'Gà mọng nước phủ sốt teriyaki mặn ngọt.',
          zh: '多汁鸡肉裹甜咸照烧酱。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/foods/teriyakichicken.jpg',
      },
      {
        id: 'beef-bbq',
        name: { en: 'BBQ Beef with Rice', lo: 'ບາບີຄິວຊີ້ນກັບເຂົ້າ', th: 'เนื้อบาร์บีคิวกับข้าว', vi: 'Bò nướng cơm', zh: '烤牛肉饭' },
        desc: {
          en: 'Smoky grilled beef served over fragrant steamed rice.',
          lo: 'ຊີ້ນຍ່າງກິ່ນຫອມ ກັບເຂົ້າຈ້າວຫອມນຶ່ງ.',
          th: 'เนื้อย่างหอมกรุ่นเสิร์ฟบนข้าวสวยหอม.',
          vi: 'Thịt bò nướng thơm dùng cùng cơm trắng dẻo thơm.',
          zh: '烟熏烤牛肉配香喷喷米饭。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/foods/ricewithbbq.jpg',
      },
    ],
  },
  {
    id: 'desserts',
    title: { en: 'Desserts', lo: 'ຂອງຫວານ', th: 'ของหวาน', vi: 'Tráng miệng', zh: '甜点' },
    items: [
      {
        id: 'ice-cream',
        name: { en: 'Artisan Ice Cream', lo: 'ໄອສຄຣີມ', th: 'ไอศกรีม', vi: 'Kem thủ công', zh: '手工冰淇淋' },
        desc: {
          en: 'Smooth, creamy scoops in delightful seasonal flavours.',
          lo: 'ໄອສຄຣີມນຸ້ມນວນ ຫຼາກລົດຊາດຕາມລະດູ.',
          th: 'ไอศกรีมเนียนนุ่มหลากรสตามฤดู.',
          vi: 'Kem mịn béo với hương vị theo mùa hấp dẫn.',
          zh: '顺滑香浓，多款时令口味。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/sweets/icecream.jpg',
        signature: true,
      },
      {
        id: 'sweet-treat',
        name: { en: 'Signature Sweet Plate', lo: 'ຈານຂອງຫວານພິເສດ', th: 'จานของหวานพิเศษ', vi: 'Đĩa ngọt đặc biệt', zh: '招牌甜品拼盘' },
        desc: {
          en: 'A beautifully plated selection of our finest sweets.',
          lo: 'ຈານຂອງຫວານຄັດສັນ ຈັດແຕ່ງສວຍງາມ.',
          th: 'จานของหวานคัดสรร จัดเสิร์ฟอย่างสวยงาม.',
          vi: 'Đĩa tráng miệng tuyển chọn, trình bày tinh tế.',
          zh: '精选甜品，摆盘精美。',
        },
        price: '₭ xxxxxx',
        image: '/images/Sythan/sweets/sweet2.jpg',
      },
    ],
  },
];
