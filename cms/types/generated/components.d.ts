import type { Schema, Struct } from '@strapi/strapi';

export interface AdAudience extends Struct.ComponentSchema {
  collectionName: 'components_ad_audiences';
  info: {
    description: 'A customer group card.';
    displayName: 'Audience';
    icon: 'user';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'desktop',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'plug',
        'chip',
        'solar',
        'home',
        'shop',
        'office',
        'search',
        'tag',
        'lock',
        'shield',
        'certified',
        'warehouse',
        'recycle',
        'rupee',
        'truck',
        'server',
        'router',
        'rack',
        'tower',
        'magnet',
        'erase',
        'shred',
        'document',
        'calendar',
        'layers',
        'tools',
        'bank',
        'factory',
        'government',
        'users',
      ]
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
  };
}

export interface AdAudiences extends Struct.ComponentSchema {
  collectionName: 'components_ad_audiencess';
  info: {
    description: 'The customer group cards.';
    displayName: 'Who it is for';
    icon: 'user';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    list: Schema.Attribute.Component<'ad.audience', true> &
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

export interface AdCities extends Struct.ComponentSchema {
  collectionName: 'components_ad_citiess';
  info: {
    description: 'Optional: the cities the ads target.';
    displayName: 'Cities';
    icon: 'pinMap';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    list: Schema.Attribute.Component<'ad.city', true> &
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

export interface AdCity extends Struct.ComponentSchema {
  collectionName: 'components_ad_citys';
  info: {
    description: 'A place tile. The first city spans the whole row.';
    displayName: 'City';
    icon: 'pinMap';
  };
  attributes: {
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface AdClosing extends Struct.ComponentSchema {
  collectionName: 'components_ad_closings';
  info: {
    description: 'The last call to action.';
    displayName: 'Closing';
    icon: 'bullhorn';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface AdForm extends Struct.ComponentSchema {
  collectionName: 'components_ad_forms';
  info: {
    description: 'The quote pop-up.';
    displayName: 'Quote form';
    icon: 'envelop';
  };
  attributes: {
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    note: Schema.Attribute.Text & Schema.Attribute.Required;
    submit: Schema.Attribute.String &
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

export interface AdHero extends Struct.ComponentSchema {
  collectionName: 'components_ad_heros';
  info: {
    description: 'The top of the page. Picture: pick a built-in one, or upload your own to use instead. Photo: "cover" crops it in a rounded frame, "full" shows a banner whole; leave empty for a cut-out illustration. Art: drawn, moving objects instead of a picture. On Tamil Nadu pages "Tamil Nadu" in the accent line turns green. Badge and assurance are for drawn-art pages.';
    displayName: 'Hero';
    icon: 'picture';
  };
  attributes: {
    accent: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    art: Schema.Attribute.Enumeration<['devices', 'degaussing', 'demolition']>;
    assurance: Schema.Attribute.Component<'pillar.point', true>;
    badge: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    call: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
    callShort: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
      }>;
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
    ctaShort: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
      }>;
    headerCta: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 24;
      }>;
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 220;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    photo: Schema.Attribute.Enumeration<['cover', 'full']>;
    picture: Schema.Attribute.Enumeration<
      [
        'lp-ewaste-to-cash',
        'lp-corporate-ewaste',
        'lp-hdd-degaussing',
        'lp-office-demolition',
        'lp-tn-corporate-ewaste',
        'lp-tn-hdd-degaussing',
        'lp-tn-office-demolition',
        'gallery-collection',
        'handle-servers',
        'data-hdd-open',
        'service-office',
        'ind-itpark',
        'data-hdd-dark',
        'card-office-clearance',
      ]
    >;
    pillars: Schema.Attribute.Component<'ad.pillar', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface AdItem extends Struct.ComponentSchema {
  collectionName: 'components_ad_items';
  info: {
    description: 'One thing collected.';
    displayName: 'Item';
    icon: 'layer';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'desktop',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'plug',
        'chip',
        'solar',
        'home',
        'shop',
        'office',
        'search',
        'tag',
        'lock',
        'shield',
        'certified',
        'warehouse',
        'recycle',
        'rupee',
        'truck',
        'server',
        'router',
        'rack',
        'tower',
        'magnet',
        'erase',
        'shred',
        'document',
        'calendar',
        'layers',
        'tools',
        'bank',
        'factory',
        'government',
        'users',
      ]
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
  };
}

export interface AdItems extends Struct.ComponentSchema {
  collectionName: 'components_ad_itemss';
  info: {
    description: 'The list of items collected.';
    displayName: 'What we collect';
    icon: 'layer';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    list: Schema.Attribute.Component<'ad.item', true> &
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

export interface AdPillar extends Struct.ComponentSchema {
  collectionName: 'components_ad_pillars';
  info: {
    description: 'An icon with two short lines, under the hero picture.';
    displayName: 'Tile';
    icon: 'apps';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'desktop',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'plug',
        'chip',
        'solar',
        'home',
        'shop',
        'office',
        'search',
        'tag',
        'lock',
        'shield',
        'certified',
        'warehouse',
        'recycle',
        'rupee',
        'truck',
        'server',
        'router',
        'rack',
        'tower',
        'magnet',
        'erase',
        'shred',
        'document',
        'calendar',
        'layers',
        'tools',
        'bank',
        'factory',
        'government',
        'users',
      ]
    > &
      Schema.Attribute.Required;
    sub: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
  };
}

export interface AdReason extends Struct.ComponentSchema {
  collectionName: 'components_ad_reasons';
  info: {
    description: 'A reason to choose SKV.';
    displayName: 'Reason';
    icon: 'star';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      [
        'desktop',
        'laptop',
        'tv',
        'mobile',
        'battery',
        'ac',
        'fridge',
        'washer',
        'printer',
        'plug',
        'chip',
        'solar',
        'home',
        'shop',
        'office',
        'search',
        'tag',
        'lock',
        'shield',
        'certified',
        'warehouse',
        'recycle',
        'rupee',
        'truck',
        'server',
        'router',
        'rack',
        'tower',
        'magnet',
        'erase',
        'shred',
        'document',
        'calendar',
        'layers',
        'tools',
        'bank',
        'factory',
        'government',
        'users',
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

export interface AdReasons extends Struct.ComponentSchema {
  collectionName: 'components_ad_reasonss';
  info: {
    description: 'Reasons to choose SKV, beside a picture. Pick a built-in picture, or upload your own.';
    displayName: 'Why SKV';
    icon: 'star';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    imageAlt: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 220;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    list: Schema.Attribute.Component<'ad.reason', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    picture: Schema.Attribute.Enumeration<
      [
        'lp-ewaste-to-cash',
        'lp-corporate-ewaste',
        'lp-hdd-degaussing',
        'lp-office-demolition',
        'lp-tn-corporate-ewaste',
        'lp-tn-hdd-degaussing',
        'lp-tn-office-demolition',
        'gallery-collection',
        'handle-servers',
        'data-hdd-open',
        'service-office',
        'ind-itpark',
        'data-hdd-dark',
        'card-office-clearance',
      ]
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface AdStep extends Struct.ComponentSchema {
  collectionName: 'components_ad_steps';
  info: {
    description: 'One step.';
    displayName: 'Step';
    icon: 'arrowRight';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface AdSteps extends Struct.ComponentSchema {
  collectionName: 'components_ad_stepss';
  info: {
    description: 'How it works.';
    displayName: 'Steps';
    icon: 'arrowRight';
  };
  attributes: {
    cta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    list: Schema.Attribute.Component<'ad.step', true> &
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

export interface GuideAuthor extends Struct.ComponentSchema {
  collectionName: 'components_guide_authors';
  info: {
    description: 'The author box at the end.';
    displayName: 'Author';
    icon: 'user';
  };
  attributes: {
    bio: Schema.Attribute.Text & Schema.Attribute.Required;
    moreHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    moreLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    role: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface GuideIconItem extends Struct.ComponentSchema {
  collectionName: 'components_guide_icon_items';
  info: {
    description: 'An icon with a title and a sentence.';
    displayName: 'Step';
    icon: 'arrowRight';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      ['laptop', 'pricing', 'erase', 'recycle', 'battery']
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface GuidePromo extends Struct.ComponentSchema {
  collectionName: 'components_guide_promos';
  info: {
    description: 'The offer box beside the guide.';
    displayName: 'Offer box';
    icon: 'bullhorn';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    highlight: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    tiles: Schema.Attribute.Component<'guide.tile', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface GuideRelated extends Struct.ComponentSchema {
  collectionName: 'components_guide_relateds';
  info: {
    description: 'A card linking to a related page.';
    displayName: 'Related page';
    icon: 'link';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    tag: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface GuideSection extends Struct.ComponentSchema {
  collectionName: 'components_guide_sections';
  info: {
    description: 'One section of the guide, listed in its contents. Anchor: the #address used by the contents list (letters, numbers and dashes). Body is Markdown: blank lines between paragraphs; "### " for a subheading; "- " lines for a list; "> **Label** text" for a highlighted note; a | table | with a header row, optionally followed by a "Table: caption" line; and a line {{steps}} where the "how it works" card goes. Use **bold** and [link text](/address) inside text.';
    displayName: 'Section';
    icon: 'layer';
  };
  attributes: {
    anchor: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    body: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 140;
      }>;
  };
}

export interface GuideSteps extends Struct.ComponentSchema {
  collectionName: 'components_guide_stepss';
  info: {
    description: 'The "how it works" card, placed where a section says {{steps}}.';
    displayName: 'How it works';
    icon: 'arrowRight';
  };
  attributes: {
    ctaHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 40;
      }>;
    items: Schema.Attribute.Component<'guide.icon-item', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    linkHref: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    linkLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    note: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
  };
}

export interface GuideTile extends Struct.ComponentSchema {
  collectionName: 'components_guide_tiles';
  info: {
    description: 'A small icon tile in the offer box.';
    displayName: 'Tile';
    icon: 'apps';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['laptop', 'pricing', 'erase', 'recycle', 'battery']
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 30;
      }>;
  };
}

export interface PageItem extends Struct.ComponentSchema {
  collectionName: 'components_page_items';
  info: {
    description: 'One card, step, point or row in a section. Fill in only the fields that section uses.';
    displayName: 'Item';
    icon: 'bulletList';
  };
  attributes: {
    body: Schema.Attribute.Text;
    label: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    link: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    value: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
  };
}

export interface PageSection extends Struct.ComponentSchema {
  collectionName: 'components_page_sections';
  info: {
    description: "One section of the page. Its key says where it appears on the website: don't change the key. Fill in only the fields that section uses; a new line in a heading starts a new line on the page.";
    displayName: 'Section';
    icon: 'layout';
  };
  attributes: {
    body: Schema.Attribute.Text;
    buttonLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    buttonLink: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    heading: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 250;
      }>;
    headingHighlight: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'page.item', true>;
    key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    secondaryLabel: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    secondaryLink: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
  };
}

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

export interface PillarFeature extends Struct.ComponentSchema {
  collectionName: 'components_pillar_features';
  info: {
    description: "A section written for this page only. Layout: factors (numbered cards), comparison (two panels side by side; a line starting with '- ' in a panel's text is a bullet), checklist (ticked list beside the intro) or explainer (paragraphs beside a numbered list). The first section appears after 'Why choose', the second after the cards.";
    displayName: 'Page section';
    icon: 'layout';
  };
  attributes: {
    body: Schema.Attribute.Text;
    intro: Schema.Attribute.Text;
    layout: Schema.Attribute.Enumeration<
      ['factors', 'comparison', 'checklist', 'explainer']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'factors'>;
    points: Schema.Attribute.Component<'pillar.feature-point', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 2;
        },
        number
      >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

export interface PillarFeaturePoint extends Struct.ComponentSchema {
  collectionName: 'components_pillar_feature_points';
  info: {
    description: 'One point, factor, column or checklist line in a page section. Icon is optional; without one the point shows its number.';
    displayName: 'Feature point';
    icon: 'bulletList';
  };
  attributes: {
    body: Schema.Attribute.Text;
    icon: Schema.Attribute.Enumeration<
      [
        'battery',
        'building',
        'calendar',
        'chip',
        'clipboard',
        'desktop',
        'document',
        'erase',
        'laptop',
        'layers',
        'lock',
        'magnet',
        'mobile',
        'pin',
        'plug',
        'printer',
        'recycle',
        'search',
        'server',
        'shield',
        'shred',
        'tools',
        'truck',
        'tv',
        'users',
        'warehouse',
        'washer',
      ]
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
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
        'old-computers',
        'laptop-stack',
        'tv-pile',
        'batteries',
        'old-phones',
        'old-ac',
        'old-fridge',
        'old-appliances',
        'printers',
        'electrical-waste',
        'pcb-pile',
        'solar-panels',
        'itad-laptop',
        'server-rack',
        'ups-batteries',
        'certificate',
        'blancco',
        'shredding',
        'storage-media',
        'cubicles',
        'server-room',
        'office-move',
        'bank-branch',
        'corporate-it',
        'telecom-site',
        'government-office',
        'factory-floor',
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
    description: 'A sector card. With a page address, the card links to that page (only once the page is published).';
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

export interface SiteOffice extends Struct.ComponentSchema {
  collectionName: 'components_site_offices';
  info: {
    description: 'An SKV office or branch. The first one listed is shown as the head office.';
    displayName: 'Office';
    icon: 'pinMap';
  };
  attributes: {
    addressLines: Schema.Attribute.Text & Schema.Attribute.Required;
    area: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 80;
      }>;
    city: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    googleListing: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    headOffice: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    justdialListing: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    locality: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    mapQuery: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 250;
      }>;
    postalCode: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 12;
      }>;
    region: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    street: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface SiteSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_site_social_links';
  info: {
    description: 'A profile on a social platform.';
    displayName: 'Social link';
    icon: 'link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['Facebook', 'Instagram', 'LinkedIn', 'YouTube', 'X']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
  };
}

export interface SiteStat extends Struct.ComponentSchema {
  collectionName: 'components_site_stats';
  info: {
    description: 'A figure shown in the stats strips, e.g. 10K+ Completed projects.';
    displayName: 'Figure';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    suffix: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 6;
      }>;
    value: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'ad.audience': AdAudience;
      'ad.audiences': AdAudiences;
      'ad.cities': AdCities;
      'ad.city': AdCity;
      'ad.closing': AdClosing;
      'ad.form': AdForm;
      'ad.hero': AdHero;
      'ad.item': AdItem;
      'ad.items': AdItems;
      'ad.pillar': AdPillar;
      'ad.reason': AdReason;
      'ad.reasons': AdReasons;
      'ad.step': AdStep;
      'ad.steps': AdSteps;
      'guide.author': GuideAuthor;
      'guide.icon-item': GuideIconItem;
      'guide.promo': GuidePromo;
      'guide.related': GuideRelated;
      'guide.section': GuideSection;
      'guide.steps': GuideSteps;
      'guide.tile': GuideTile;
      'page.item': PageItem;
      'page.section': PageSection;
      'pillar.certifications': PillarCertifications;
      'pillar.faq': PillarFaq;
      'pillar.faq-item': PillarFaqItem;
      'pillar.feature': PillarFeature;
      'pillar.feature-point': PillarFeaturePoint;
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
      'site.office': SiteOffice;
      'site.social-link': SiteSocialLink;
      'site.stat': SiteStat;
    }
  }
}
