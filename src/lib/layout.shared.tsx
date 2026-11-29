import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Klui',
    },
    links: [
      {
        text: 'Home',
        url: '/',
      },
    ],
  };
}
