// Thông tin dùng chung cho Schema.org, Footer và trang liên hệ (nguồn NAP duy nhất)
export const SITE_URL = "https://btacademy.com.vn";
export const DEFAULT_OG_IMAGE = "https://btacademy.com.vn/images/banner-bta.jpg";
export const PHONE_E164 = "+84-988-027-494";
export const CONTACT_EMAIL = "btacademy473@gmail.com";

// Kênh mạng xã hội chính thức (dùng cho Footer / Liên hệ)
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61564432965502",
  youtube: "https://www.youtube.com/@mc_btacademy",
  tiktok: "https://www.tiktok.com/@btacademy6",
  instagram: "https://www.instagram.com/daotaomc/",
};

// Toàn bộ hồ sơ thực thể (sameAs) cho JSON-LD Organization
export const SAME_AS = [
  SOCIAL_LINKS.facebook,
  SOCIAL_LINKS.youtube,
  SOCIAL_LINKS.tiktok,
  SOCIAL_LINKS.instagram,
  "https://linktr.ee/btacademyvn",
  "https://issuu.com/btacademy-mc",
  "https://www.yumpu.com/user/btacademyvn",
  "https://www.brownbook.net/business/56484328/bt-academy-%C4%91%C3%A0o-t%E1%BA%A1o-mc-thuy%E1%BA%BFt-tr%C3%ACnh-gi%E1%BB%8Dng-n%C3%B3i",
  "https://www.scribd.com/user/1054509070/BT-Academy-%C4%90ao-t%E1%BA%A1o-MC-Thuy%E1%BA%BFt-trinh-Gi%E1%BB%8Dng-noi",
  "https://www.slideshare.net/BTAcademyotoMCThuytt",
  "https://wakelet.com/@btacademyvn",
  "https://www.pearltrees.com/btacademyvn",
  "https://www.hotfrog.com.vn/company/AaKW1cdlcXe5o7cUG3_0qA/bt-academy-dao-tao-mc-thuyet-trinh-giong-noi/ha-noi/training-programs",
];

// 3 cơ sở – thứ tự hiển thị cố định
export const CAMPUSES = {
  hanoi: {
    code: "CS1 - Hà Nội",
    name: "BT Academy Hà Nội - Hoàn Kiếm",
    label: "Hà Nội (Hoàn Kiếm)",
    streetAddress: "19 Nguyễn Gia Thiều",
    district: "Hoàn Kiếm",
    addressLocality: "Hoàn Kiếm",
    addressRegion: "Hà Nội",
    postalCode: "100000",
    fullAddress: "19 Nguyễn Gia Thiều, Hoàn Kiếm, Hà Nội",
    url: "/khoa-hoc/hoc-mc-thuyet-trinh-tai-ha-noi",
  },
  minhkhai: {
    code: null, // chưa có trong enum locations của Course/ClassSchedule
    name: "BT Academy Hà Nội - Minh Khai",
    label: "Hà Nội (Minh Khai)",
    streetAddress: "Imperia Sky Garden, 423 Minh Khai",
    district: "Hai Bà Trưng",
    addressLocality: "Hai Bà Trưng",
    addressRegion: "Hà Nội",
    postalCode: "100000",
    fullAddress: "Imperia Sky Garden, 423 Minh Khai, Hai Bà Trưng, Hà Nội",
    url: "/khoa-hoc/hoc-mc-thuyet-trinh-tai-ha-noi",
  },
  thainguyen: {
    code: "CS2 - Thái Nguyên",
    name: "BT Academy Thái Nguyên",
    label: "Thái Nguyên",
    streetAddress: "Tầng 3, Tòa nhà Viettel, Số 4 Hoàng Văn Thụ",
    district: "TP. Thái Nguyên",
    addressLocality: "Thái Nguyên",
    addressRegion: "Thái Nguyên",
    postalCode: "240000",
    fullAddress: "Tầng 3, Tòa nhà Viettel, Số 4 Hoàng Văn Thụ, TP. Thái Nguyên",
    url: "/khoa-hoc/hoc-mc-thuyet-trinh-tai-thai-nguyen",
  },
};

export const CAMPUS_LIST = [CAMPUSES.hanoi, CAMPUSES.minhkhai, CAMPUSES.thainguyen];

export const toPostalAddress = (c, withName = true) => ({
  "@type": "PostalAddress",
  ...(withName ? { name: c.name } : {}),
  streetAddress: c.streetAddress,
  addressLocality: c.addressLocality,
  addressRegion: c.addressRegion,
  postalCode: c.postalCode,
  addressCountry: "VN",
});

export const POSTAL_ADDRESSES = CAMPUS_LIST.map((c) => toPostalAddress(c));

export const toPlace = (c) => ({
  "@type": "Place",
  name: c.name,
  address: toPostalAddress(c, false),
});
