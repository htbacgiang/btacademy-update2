// pages/index.js
import Head from "next/head";
import Link from "next/link";
import DefaultLayout from "../components/layout/DefaultLayout";
import HeroBannerV2 from "../components/common/HeroBannerV2";
import AboutSection from "../components/common/AboutSection";
import OrganicProcess from "../components/about/OrganicProcess";
import PostCard from "../components/common/PostCard";
import { readPostsFromDb, formatPosts } from "../lib/utils";
import HeroSectionBlog from "../components/ecobacgiang/HeroSectionBlog";
import FQSection from "../components/btacademy/FAQSection";
import NewsletterSignup from "../components/ecobacgiang/NewsletterSignup";
import FeaturedCourses from '../components/common/FeaturedCourses';
import TeachersSection from '../components/common/TeachersSection';
import teachersData from '../data/teachers.json';
import { ScrollingGallery } from '../components/gallery';
import VideoGallery from '../components/common/VideoGallery';
import { SAME_AS } from '../utils/siteInfo';
export default function Home({ posts, meta }) {
  // JSON-LD Schema.org cho BT Academy
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "BT Academy",
    alternateName: "Trung tâm đào tạo MC BT Academy",
    url: "https://btacademy.com.vn",
    logo: "https://btacademy.com.vn/logobtacademy.png",
    sameAs: SAME_AS,
    description:
      "BT Academy - Trung tâm đào tạo MC, Thuyết trình, Giọng nói hàng đầu tại Hà Nội và Thái Nguyên với đội ngũ giảng  viên giàu kinh nghiệm.",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "19 Nguyễn Gia Thiều, Hoàn Kiếm",
        addressLocality: "Hà Nội",
        addressCountry: "VN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Tòa nhà Viettel, Số 4 Hoàng Văn Thụ",
        addressLocality: "Thái Nguyên",
        addressCountry: "VN",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84-988-027-494",
      contactType: "customer service",
    },
    offers: {
      "@type": "Offer",
      description: "Khóa học đào tạo MC chuyên nghiệp",
      category: "Education",
    },
  };

  return (
    <DefaultLayout meta={meta} navbarVersion="v2">
      <Head>
        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      {/* <BirthdayPopup /> */}
      <HeroBannerV2 />
      <AboutSection />
      <FeaturedCourses />
      <TeachersSection
        teachers={teachersData.slice(0, 3)}
        title="Đội ngũ giảng viên"
        subtitle="Những chuyên gia hàng đầu trong lĩnh vực MC"
      />
      <OrganicProcess />
      <ScrollingGallery />
      <VideoGallery maxVideos={6} />
      <FQSection />
      <HeroSectionBlog />
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-3 px-2 pb-6">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        {/* Mobile View All - Bottom of Section */}
        <div className="text-center pb-8 sm:hidden">
          <Link
            href="/bai-viet"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors py-2 px-4"
          >
            <span>Xem tất cả bài viết</span>
            <span>→</span>
          </Link>
        </div>
      </div>
      <NewsletterSignup />
    </DefaultLayout>
  );
}

export async function getServerSideProps({ res }) {
  // Trang không phụ thuộc session -> cho phép CDN cache ngắn hạn để giảm TTFB
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  let posts = [];
  try {
    const raw = await readPostsFromDb(8, 0);
    posts = formatPosts(raw);
  } catch (error) {
    console.error("Failed to load posts for home page:", error);
  }

  // SEO meta cho BT Academy
  const meta = {
    title: "BT Academy – Đào tạo MC, Thuyết trình, Giọng nói tại Hà Nội & Thái Nguyên",
    description:
        "BT Academy đào tạo MC, luyện giọng nói, thuyết trình và giao tiếp cho trẻ em và người lớn tại Hà Nội, Thái Nguyên. Giảng viên giàu kinh nghiệm, học thực chiến.",
    keywords:
      "BT Academy, đào tạo MC, dẫn chương trình, phát thanh viên, khóa học MC, MC chuyên nghiệp, đào tạo truyền hình, MC VTV, MC HTV, học MC online, khóa học MC cơ bản, khóa học MC nâng cao",
    robots: "index, follow",
    author: "BT Academy",
    canonical: "https://btacademy.com.vn",
    og: {
      title: "BT Academy – Đào tạo MC, Thuyết trình, Giọng nói tại Hà Nội & Thái Nguyên",
      description:
        "BT Academy đào tạo MC, luyện giọng nói, thuyết trình và giao tiếp cho trẻ em và người lớn tại Hà Nội, Thái Nguyên. Giảng viên giàu kinh nghiệm, học thực chiến.",
      type: "website",
      image: "https://btacademy.com.vn/images/banner-bta.jpg",
      imageWidth: "1200",
      imageHeight: "630",
      url: "https://btacademy.com.vn",
    },
    twitter: {
      card: "summary_large_image",
      title: "BT Academy – Đào tạo MC, Thuyết trình, Giọng nói tại Hà Nội & Thái Nguyên",
      description:
        "BT Academy đào tạo MC, luyện giọng nói, thuyết trình và giao tiếp cho trẻ em và người lớn tại Hà Nội, Thái Nguyên. Giảng viên giàu kinh nghiệm, học thực chiến.",
      image: "https://btacademy.com.vn/images/banner-bta.jpg",
    },
  };

  return {
    props: {
      posts: JSON.parse(JSON.stringify(posts)),
      meta,
    },
  };
}
