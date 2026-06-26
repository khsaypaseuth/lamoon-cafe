/**
 * Branch data — add a new branch by appending an object to this array.
 * `name` / `nameLao` are shown together on the branch card.
 * `mapEmbed` is the Google Maps "Embed a map" iframe `src` URL (optional).
 * Set `photo` to a path under /public/images. Use a placeholder if not ready.
 */
export type Branch = {
  id: string;
  name: string;
  nameLao: string;
  phone: string;
  mapUrl: string;
  mapEmbed?: string;
  hours: string; // placeholder — update with real opening hours
  photo: string;
  address?: string;
  featured?: boolean;
};

export const branches: Branch[] = [
  {
    id: 'sythan',
    name: 'Lamoon Cafe Sythan 1950',
    nameLao: 'ຮ້ານ ລະມຸນຄາເຟ່ ສີຖານ 1950',
    phone: '+856 20 57601115',
    mapUrl: 'https://maps.app.goo.gl/ef1WMqfUYamG6aBP9',
    // TODO: replace with the official Google Maps embed URL for Sythan branch
    mapEmbed:
      'https://www.google.com/maps?q=Lamoon+Cafe+Sythan+1950+Vientiane&output=embed',
    hours: '07:00 – 22:00 (Daily)', // placeholder
    photo: '/images/Sythan/building.jpg',
    address: 'Sythan, Vientiane, Laos',
    featured: true,
  },
  {
    id: 'holiday-inn',
    name: 'Lamoon Cafe & Bistro — Holiday Inn',
    nameLao: 'ຮ້ານ ລະມຸນ ຄາເຟ່ ສາຂາ ໂຮງແຮມ ຮໍລິເດອິນ',
    phone: '+856 20 59165464',
    mapUrl: 'https://maps.app.goo.gl/E6eqFEQq2SLAWFto9',
    // TODO: replace with the official Google Maps embed URL for Holiday Inn branch
    mapEmbed:
      'https://www.google.com/maps?q=Holiday+Inn+Vientiane&output=embed',
    hours: '07:00 – 22:00 (Daily)', // placeholder
    // TODO: replace with a real photo of the Holiday Inn branch
    photo: '/images/Sythan/decor/night.jpg',
    address: 'Holiday Inn, Vientiane, Laos',
  },
];
