export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:your.email@example.com',
    icon: 'mail',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/1234567890',
    icon: 'message-circle',
  },
];

