import { HomeIcon, PenLineIcon } from 'lucide-react';

export const siteConfig = {
  name: 'cakegaly.com',
  description: '技術のことや日々のことを、のんびりと書き残すブログです。',
  url: 'https://cakegaly.com',
  links: {
    x: 'https://twitter.com/cakegaly',
    github: 'https://github.com/cakegaly',
    zenn: 'https://zenn.dev/cakegaly',
  },
  copyRight: 'cakegaly',
  email: 'cakegaly@gmail.com',
  author: {
    name: 'cakegaly',
    bio: 'Software Engineer',
  },
  navItems: [
    {
      title: 'ホーム',
      href: '/',
      icon: HomeIcon,
    },
    {
      title: 'ブログ',
      href: '/blog',
      icon: PenLineIcon,
    },
  ],
};

export const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#202226',
};
