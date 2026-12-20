import { generateSitemapXml } from '../../../utils/sitemapData';

// /api/sitemap.xml – cũng phục vụ /sitemap.xml qua rewrite trong next.config.js
const handler = async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', ['GET', 'HEAD']);
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { xml, count } = await generateSitemapXml();
    console.log(`BT Academy sitemap generated: ${count} URLs`);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    return res.status(200).send(xml);
  } catch (error) {
    console.error('Lỗi khi tạo sitemap:', error);
    return res.status(500).end('Lỗi máy chủ khi tạo sitemap');
  }
};

export default handler;
