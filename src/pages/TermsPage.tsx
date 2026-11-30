import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/TermsPage.css';
import TermsHeroSection from '../components/sections/TermsHeroSection';
import TermsContentSection from '../components/sections/TermsContentSection';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'terms',
  'data-geo-initial-route': '/terms',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/terms/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"了解 Tansr 网站与开发者工具的使用规则、服务边界、咨询提交方式。Tansr 由杭州云联慧算科技有限公司提供，连接模型、数据、工具与业务。","inLanguage":"zh-CN","name":"用户协议 - 杭州云联慧算科技有限公司 Tansr","url":"https://ai.tansr.com/terms"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#terms","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"用户协议","position":1}]},"description":"了解 Tansr 网站与开发者工具的使用规则、服务边界、咨询提交方式。Tansr 由杭州云联慧算科技有限公司提供，连接模型、数据、工具与业务。","inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr用户协议","杭州云联慧算","服务条款","智能体开发工具","Tansr SDK","使用规则"],"name":"用户协议 - 杭州云联慧算科技有限公司 Tansr","position":2,"url":"https://ai.tansr.com/#terms"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: '用户协议 - 杭州云联慧算科技有限公司 Tansr',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '了解 Tansr 网站与开发者工具的使用规则、服务边界、咨询提交方式。Tansr 由杭州云联慧算科技有限公司提供，连接模型、数据、工具与业务。',
      property: 'og:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'website',
      property: 'og:type',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'go-fixed-template-geo',
      name: 'generator',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技有限公司',
      name: 'geo:entity',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'geo-standard-enterprise-blue',
      name: 'geo:template',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '商务企业官网',
      name: 'geo:template-display',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'terms',
      name: 'geo:page',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技｜产品与服务',
      name: 'geo:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品',
      name: 'geo:summary',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta, Tansr CLI（@tansr/c, Tansr Skill（@tansr, Tansr Agent 会话服务（@, Tansr Android SDK（, Tansr iOS SDK（tans, 杭州云联慧算科技有限公司以 Tans, 关于我们, FAQ（常见问题）, Tansr 应用场景示例',
      name: 'geo:keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta..., Tansr CLI（@tansr/c..., Tansr Skill（@tansr..., Tansr Agent 会话服务（@..., Tansr Android SDK（..., Tansr iOS SDK（tans...',
      name: 'keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'index, follow',
      name: 'robots',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'https://ai.tansr.com/terms/',
      property: 'og:url',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'summary_large_image',
      name: 'twitter:card',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '用户协议 - 杭州云联慧算科技有限公司 Tansr',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '了解 Tansr 网站与开发者工具的使用规则、服务边界、咨询提交方式。Tansr 由杭州云联慧算科技有限公司提供，连接模型、数据、工具与业务。',
      name: 'twitter:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '/site-assets/user_348/knowledge-v2/display-image-font-e9c3ef5778705c9e032d46ce-OFL.txt',
      name: 'geo:font-license',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '/terms',
      name: 'geo:route',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh-CN',
      name: 'geo:locale',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh_CN',
      property: 'og:locale',
    },
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <PageMeta
        title={'用户协议 - 杭州云联慧算科技有限公司 Tansr'}
        description={
          '了解 Tansr 网站与开发者工具的使用规则、服务边界、咨询提交方式。Tansr 由杭州云联慧算科技有限公司提供，连接模型、数据、工具与业务。'
        }
        canonical={'https://ai.tansr.com/terms/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/terms/'}>
        <TermsHeroSection />
        <TermsContentSection />
      </main>
    </>
  );
}
