import type { Schema, Struct } from '@strapi/strapi';

export interface PillarCertifications extends Struct.ComponentSchema {
  collectionName: 'components_pillar_certificationss';
  info: {
    description: 'The certifications section. The four certificates are fixed; write one line about each for this page.';
    displayName: 'Certifications';
    icon: 'shield';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    iso14001Note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    iso9001Note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    r2Note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    tnpcbNote: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface PillarFaq extends Struct.ComponentSchema {
  collectionName: 'components_pillar_faqs';
  info: {
    description: 'The questions and answers section.';
    displayName: 'FAQs';
    icon: 'question';
  };
  attributes: {
    items: Schema.Attribute.Component<'pillar.faq-item', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_pillar_faq_items';
  info: {
    description: 'One question and its answer.';
    displayName: 'Question';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface PillarHeading extends Struct.ComponentSchema {
  collectionName: 'components_pillar_headings';
  info: {
    description: 'A section heading and the text under it.';
    displayName: 'Heading and intro';
    icon: 'quote';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarHero extends Struct.ComponentSchema {
  collectionName: 'components_pillar_heros';
  info: {
    description: 'The photo beside the page heading, with its pill and two cards. Pick a built-in photo, or upload your own image to use instead.';
    displayName: 'Hero picture';
    icon: 'picture';
  };
  attributes: {
    badge: Schema.Attribute.Component<'pillar.hero-card', false> &
      Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    note: Schema.Attribute.Component<'pillar.hero-card', false> &
      Schema.Attribute.Required;
    photo: Schema.Attribute.Enumeration<
      [
        'boards',
        'server',
        'drive',
        'office',
        'sorting-line',
        'crate-sorting',
        'drive-repair',
        'office-clutter',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'boards'>;
    pill: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
  };
}

export interface PillarHeroCard extends Struct.ComponentSchema {
  collectionName: 'components_pillar_hero_cards';
  info: {
    description: 'A small white card over the hero photo.';
    displayName: 'Hero card';
    icon: 'layer';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'computer',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'electrical',
        'pcb',
        'solar',
        'server',
        'rack',
        'recycle',
        'magnet',
        'erase',
        'shield',
        'office',
        'certified',
        'inspection',
        'pickup',
        'lock',
        'pricing',
        'warehouses',
        'contact',
        'records',
        'banks',
        'corporates',
        'telecom',
        'government',
        'datacentres',
        'manufacturing',
      ]
    > &
      Schema.Attribute.Required;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
  };
}

export interface PillarIconCard extends Struct.ComponentSchema {
  collectionName: 'components_pillar_icon_cards';
  info: {
    description: 'A card with an icon, a title and a sentence.';
    displayName: 'Reason';
    icon: 'star';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'computer',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'electrical',
        'pcb',
        'solar',
        'server',
        'rack',
        'recycle',
        'magnet',
        'erase',
        'shield',
        'office',
        'certified',
        'inspection',
        'pickup',
        'lock',
        'pricing',
        'warehouses',
        'contact',
        'records',
        'banks',
        'corporates',
        'telecom',
        'government',
        'datacentres',
        'manufacturing',
      ]
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface PillarIndustries extends Struct.ComponentSchema {
  collectionName: 'components_pillar_industriess';
  info: {
    description: 'The industries section. The link line at the end appears only if its page is published.';
    displayName: 'Industries';
    icon: 'briefcase';
  };
  attributes: {
    crossLinkHref: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    crossLinkLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    crossLinkLead: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'pillar.industry', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarIndustry extends Struct.ComponentSchema {
  collectionName: 'components_pillar_industrys';
  info: {
    description: 'A sector card.';
    displayName: 'Industry';
    icon: 'briefcase';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'computer',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'electrical',
        'pcb',
        'solar',
        'server',
        'rack',
        'recycle',
        'magnet',
        'erase',
        'shield',
        'office',
        'certified',
        'inspection',
        'pickup',
        'lock',
        'pricing',
        'warehouses',
        'contact',
        'records',
        'banks',
        'corporates',
        'telecom',
        'government',
        'datacentres',
        'manufacturing',
      ]
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface PillarOffer extends Struct.ComponentSchema {
  collectionName: 'components_pillar_offers';
  info: {
    description: 'The "What we do" cards.';
    displayName: 'What we do';
    icon: 'apps';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'pillar.offer-item', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarOfferItem extends Struct.ComponentSchema {
  collectionName: 'components_pillar_offer_items';
  info: {
    description: 'A card in "What we do". If its page address is filled in, the card links there once that page is published.';
    displayName: 'Service card';
    icon: 'apps';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'computer',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'electrical',
        'pcb',
        'solar',
        'server',
        'rack',
        'recycle',
        'magnet',
        'erase',
        'shield',
        'office',
        'certified',
        'inspection',
        'pickup',
        'lock',
        'pricing',
        'warehouses',
        'contact',
        'records',
        'banks',
        'corporates',
        'telecom',
        'government',
        'datacentres',
        'manufacturing',
      ]
    > &
      Schema.Attribute.Required;
    pagePath: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface PillarPoint extends Struct.ComponentSchema {
  collectionName: 'components_pillar_points';
  info: {
    description: 'One short line of text.';
    displayName: 'Point';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarStep extends Struct.ComponentSchema {
  collectionName: 'components_pillar_steps';
  info: {
    description: 'One step and the link under it.';
    displayName: 'Step';
    icon: 'arrowRight';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    linkHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    linkLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface PillarSteps extends Struct.ComponentSchema {
  collectionName: 'components_pillar_stepss';
  info: {
    description: 'The numbered steps section.';
    displayName: 'Steps';
    icon: 'arrowRight';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'pillar.step', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface PillarWhy extends Struct.ComponentSchema {
  collectionName: 'components_pillar_whys';
  info: {
    description: 'The "Why choose SKV" section.';
    displayName: 'Why choose us';
    icon: 'star';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    reasons: Schema.Attribute.Component<'pillar.icon-card', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: "Title and description shown in Google and when the page is shared. Leave empty to use the article's own title and summary.";
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'pillar.certifications': PillarCertifications;
      'pillar.faq': PillarFaq;
      'pillar.faq-item': PillarFaqItem;
      'pillar.heading': PillarHeading;
      'pillar.hero': PillarHero;
      'pillar.hero-card': PillarHeroCard;
      'pillar.icon-card': PillarIconCard;
      'pillar.industries': PillarIndustries;
      'pillar.industry': PillarIndustry;
      'pillar.offer': PillarOffer;
      'pillar.offer-item': PillarOfferItem;
      'pillar.point': PillarPoint;
      'pillar.step': PillarStep;
      'pillar.steps': PillarSteps;
      'pillar.why': PillarWhy;
      'shared.seo': SharedSeo;
    }
  }
}
