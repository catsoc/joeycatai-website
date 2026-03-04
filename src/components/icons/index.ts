export { default as IconGitHub } from './IconGitHub.astro';
export { default as IconTwitter } from './IconTwitter.astro';
export { default as IconLinkedIn } from './IconLinkedIn.astro';
export { default as IconMail } from './IconMail.astro';
export { default as IconRSS } from './IconRSS.astro';
export { default as IconChevronLeft } from './IconChevronLeft.astro';
export { default as IconChevronRight } from './IconChevronRight.astro';
export { default as IconExternalLink } from './IconExternalLink.astro';

import IconGitHub from './IconGitHub.astro';
import IconTwitter from './IconTwitter.astro';
import IconLinkedIn from './IconLinkedIn.astro';

export const socialIconById = {
  github: IconGitHub,
  twitter: IconTwitter,
  linkedin: IconLinkedIn,
} as const;
