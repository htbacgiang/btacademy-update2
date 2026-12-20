// Nguồn dữ liệu dùng chung cho /sitemap.xml và /api/sitemap.xml
import db from './db';
import Post from '../models/Post';
import Course from '../models/Course';

export const SITE_URL = 'https://btacademy.com.vn';

// Chỉ liệt kê các trang tĩnh đang trả 200.
export const staticPages = [
  { url: '/', changefreq: 'daily', priority: '1.0' },

  { url: '/gioi-thieu', changefreq: 'monthly', priority: '0.9' },
  { url: '/nha-sang-lap', changefreq: 'monthly', priority: '0.9' },
  { url: '/khoa-hoc', changefreq: 'daily', priority: '0.9' },
  { url: '/khoa-hoc/hoc-mc-thuyet-trinh-tai-ha-noi', changefreq: 'weekly', priority: '0.9' },
  { url: '/khoa-hoc/hoc-mc-thuyet-trinh-tai-thai-nguyen', changefreq: 'weekly', priority: '0.9' },
  { url: '/lich-khai-giang', changefreq: 'weekly', priority: '0.9' },
  { url: '/bai-viet', changefreq: 'daily', priority: '0.8' },
  { url: '/video-hoc-vien', changefreq: 'weekly', priority: '0.7' },
  { url: '/lien-he', changefreq: 'monthly', priority: '0.8' },

  { url: '/chinh-sach-khoa-hoc-hoc-phi', changefreq: 'yearly', priority: '0.4' },
  { url: '/dieu-khoan-khoa-hoc', changefreq: 'yearly', priority: '0.4' },
  { url: '/chinh-sach-bao-mat', changefreq: 'yearly', priority: '0.3' },
];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Gộp "//" thừa trong path, bỏ "/" cuối (trừ trang chủ)
export const normalizePath = (p) => {
  let path = `/${String(p || '').trim()}`.replace(/\/{2,}/g, '/');
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path;
};

const isValidSlug = (slug) => typeof slug === 'string' && slug.trim().length > 0;

const toIso = (d) => {
  const date = d ? new Date(d) : null;
  return date && !isNaN(date.getTime()) ? date.toISOString() : new Date().toISOString();
};

// Bài viết: chỉ bài đã xuất bản, chưa xóa (cùng điều kiện với trang chi tiết) để không đưa URL 404 vào sitemap.
// Bài isDirectPost được phục vụ ở /{slug}, còn lại ở /bai-viet/{slug}.
export const getPostsForSitemap = async () => {
  try {
    await db.connectDb();
    const posts = await Post.find(
      {
        isDraft: { $ne: true },
        $or: [{ deletedAt: null }, { deletedAt: { $exists: false } }],
      },
      'slug updatedAt createdAt isDirectPost'
    ).lean();
    return (posts || []).filter((p) => isValidSlug(p.slug));
  } catch (error) {
    console.error('Lỗi khi lấy bài viết cho sitemap:', error);
    return [];
  }
};

// Khóa học: model đã tự lọc isDeleted qua pre(/^find/)
export const getCoursesForSitemap = async () => {
  try {
    await db.connectDb();
    const courses = await Course.find({}, 'slug updatedAt createdAt').lean();
    return (courses || []).filter((c) => isValidSlug(c.slug));
  } catch (error) {
    console.error('Lỗi khi lấy khóa học cho sitemap:', error);
    return [];
  }
};

// Tạo danh sách URL đã chuẩn hóa và khử trùng lặp
export const buildSitemapEntries = (posts = [], courses = []) => {
  const now = new Date().toISOString();
  const entries = [
    ...staticPages.map((p) => ({ ...p, lastmod: now })),
    ...courses.map((c) => ({
      url: `/khoa-hoc/${encodeURIComponent(c.slug.trim())}`,
      lastmod: toIso(c.updatedAt || c.createdAt),
      changefreq: 'weekly',
      priority: '0.9',
    })),
    ...posts.map((p) => ({
      url: `${p.isDirectPost ? '' : '/bai-viet'}/${encodeURIComponent(p.slug.trim())}`,
      lastmod: toIso(p.updatedAt || p.createdAt),
      changefreq: 'weekly',
      priority: '0.7',
    })),
  ];

  const seen = new Set();
  return entries
    .map((e) => ({ ...e, url: normalizePath(e.url) }))
    .filter((e) => {
      if (seen.has(e.url)) return false;
      seen.add(e.url);
      return true;
    });
};

export const renderSitemapXml = (entries) => {
  const body = entries
    .map(
      (e) =>
        `  <url><loc>${escapeXml(SITE_URL + (e.url === '/' ? '/' : e.url))}</loc><lastmod>${e.lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
};

export const generateSitemapXml = async () => {
  const [posts, courses] = await Promise.all([getPostsForSitemap(), getCoursesForSitemap()]);
  const entries = buildSitemapEntries(posts, courses);
  return { xml: renderSitemapXml(entries), count: entries.length };
};
