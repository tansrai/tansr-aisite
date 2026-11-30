import PageMeta from '../components/seo/PageMeta';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <PageMeta
        title="页面未找到"
        locale="zh-CN"
        htmlAttributes={{}}
        bodyAttributes={{}}
        headElements={[]}
        structuredData={[]}
      />
      <h1>页面未找到</h1>
      <p>请检查访问地址，或返回首页继续浏览。</p>
      <a href="/">返回首页</a>
    </main>
  );
}
