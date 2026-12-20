// Thông tin dùng chung cho Schema.org, Footer và trang liên hệ
export const SITE_URL = "https://btacademy.com.vn";
export const DEFAULT_OG_IMAGE = "https://btacademy.com.vn/images/banner-bta.jpg";
export const PHONE_E164 = "+84-988-027-494";
export const CONTACT_EMAIL = "daotaogiongnoi@gmail.com";

// Kênh mạng xã hội chính thức (dùng cho sameAs và Footer)
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61564432965502",
  youtube: "https://www.youtube.com/btacademy",
  instagram: "https://www.instagram.com/daotaomc",
};

export const SAME_AS = [SOCIAL_LINKS.facebook, SOCIAL_LINKS.youtube, SOCIAL_LINKS.instagram];

export const CAMPUSES = {
  hanoi: {
    name: "BT Academy CS1 Hà Nội",
    streetAddress: "19 Nguyễn Gia Thiều, Hoàn Kiếm",
    addressLocality: "Hà Nội",
    url: "/khoa-hoc/hoc-mc-thuyet-trinh-tai-ha-noi",
  },
  thainguyen: {
    name: "BT Academy CS2 Thái Nguyên",
    streetAddress: "Tòa nhà Viettel, Số 4 Hoàng Văn Thụ",
    addressLocality: "Thái Nguyên",
    url: "/khoa-hoc/hoc-mc-thuyet-trinh-tai-thai-nguyen",
  },
};
