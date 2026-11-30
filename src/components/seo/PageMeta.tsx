import { Helmet, type LinkProps, type MetaProps } from 'react-helmet-async';

type SafeHeadElement = {
  tag: 'meta' | 'link';
  attributes: Readonly<Record<string, string>>;
};

type PageMetaProps = {
  title: string;
  description?: string;
  canonical?: string;
  locale: string;
  htmlAttributes: Readonly<Record<string, string>>;
  bodyAttributes: Readonly<Record<string, string>>;
  headElements: readonly SafeHeadElement[];
  structuredData: readonly string[];
};

type SafeCrossOrigin = '' | 'anonymous' | 'use-credentials';
type SafeReferrerPolicy =
  | ''
  | 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url';

function safeCrossOrigin(value: string | undefined): SafeCrossOrigin | undefined {
  if (value === '' || value === 'anonymous' || value === 'use-credentials') return value;
  return undefined;
}

function safeReferrerPolicy(value: string | undefined): SafeReferrerPolicy | undefined {
  const allowed: readonly SafeReferrerPolicy[] = [
    '',
    'no-referrer',
    'no-referrer-when-downgrade',
    'origin',
    'origin-when-cross-origin',
    'same-origin',
    'strict-origin',
    'strict-origin-when-cross-origin',
    'unsafe-url',
  ];
  return allowed.includes(value as SafeReferrerPolicy) ? (value as SafeReferrerPolicy) : undefined;
}

function safeMetaProps(attributes: Readonly<Record<string, string>>): MetaProps | null {
  if (attributes.name) {
    return { name: attributes.name, content: attributes.content };
  }
  if (attributes.property) {
    return { property: attributes.property, content: attributes.content };
  }
  if (attributes['http-equiv']) {
    return { 'http-equiv': attributes['http-equiv'], content: attributes.content };
  }
  if (attributes.itemprop) {
    return { itemprop: attributes.itemprop, content: attributes.content };
  }
  return null;
}

function safeLinkProps(attributes: Readonly<Record<string, string>>): LinkProps | null {
  if (!attributes.rel || !attributes.href) return null;
  const props: LinkProps = {
    rel: attributes.rel,
    href: attributes.href,
  };
  if (attributes.hreflang) props.hrefLang = attributes.hreflang;
  if (attributes.media) props.media = attributes.media;
  if (attributes.sizes) props.sizes = attributes.sizes;
  if (attributes.type) props.type = attributes.type;
  if (attributes.as) props.as = attributes.as;
  const crossOrigin = safeCrossOrigin(attributes.crossorigin);
  if (crossOrigin !== undefined) props.crossOrigin = crossOrigin;
  const referrerPolicy = safeReferrerPolicy(attributes.referrerpolicy);
  if (referrerPolicy !== undefined) props.referrerPolicy = referrerPolicy;
  return props;
}

export default function PageMeta({
  title,
  description,
  canonical,
  locale,
  htmlAttributes,
  bodyAttributes,
  headElements,
  structuredData,
}: PageMetaProps) {
  const meta: MetaProps[] = description ? [{ name: 'description', content: description }] : [];
  const link: LinkProps[] = canonical ? [{ rel: 'canonical', href: canonical }] : [];
  for (const element of headElements) {
    if (element.tag === 'meta') {
      const props = safeMetaProps(element.attributes);
      if (props) meta.push(props);
      continue;
    }
    const props = safeLinkProps(element.attributes);
    if (props) link.push(props);
  }
  const script = structuredData.map((innerHTML) => ({
    type: 'application/ld+json',
    innerHTML,
  }));
  return (
    <Helmet
      title={title}
      htmlAttributes={{ ...htmlAttributes, lang: locale }}
      bodyAttributes={{ ...bodyAttributes }}
      meta={meta}
      link={link}
      script={script}
    />
  );
}
