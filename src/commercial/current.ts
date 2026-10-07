import type { CommercialOffer } from '@/foundation/commercial-content';
import { soloBusinessContentPack } from '@/content-packs/solo-business';

export const CONTENT = soloBusinessContentPack;
export const SITE = CONTENT.site;
export const HOME = CONTENT.pages.home;
export const ABOUT = CONTENT.pages.about;
export const APPLICATION = CONTENT.pages.application;
export const SERVICES = CONTENT.pages.services;
export const RESOURCES = CONTENT.pages.resources;
export const RESOURCE_DETAIL = CONTENT.pages.resourceDetail;
export const PRIVACY = CONTENT.pages.privacy;
export const NOT_FOUND = CONTENT.pages.notFound;
export const LLMS = CONTENT.pages.llms;
export const OFFERS = CONTENT.offers;
export const FAQ = CONTENT.faq;

export type Offer = CommercialOffer;
