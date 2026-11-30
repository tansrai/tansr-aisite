import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type CustomElementProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  [attribute: string]: unknown;
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      font: CustomElementProps;
      'swiper-container': CustomElementProps;
      'swiper-slide': CustomElementProps;
    }
  }
}

export {};
