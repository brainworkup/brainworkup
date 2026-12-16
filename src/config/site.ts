// Single source for practice facts. Change a phone number or link here, nowhere else.
export const site = {
  name: "BrainWorkup Neuropsychology",
  legalName: "BrainWorkup Neuropsychology, LLC",
  url: "https://brainworkup.org",
  description:
    "Expert neuropsychological evaluations for ADHD, dyslexia, learning disorders, autism, executive function, and forensic assessments in Southern California.",
  phone: "(213) 495-1155",
  phoneHref: "tel:+12134951155",
  email: "info@brainworkup.org",
  emailHref: "mailto:info@brainworkup.org",
  bookingUrl: "https://app.usemotion.com/meet/joey.trampush/consult",
  inquiryFormUrl: "https://forms.gle/UNx9qUcihytE63qt5",
  scheduleHref: "/contact/#online-inquiry",
  serviceArea: "Serving all of Southern California",
  ages: "ages 5 through adult",
  disclaimer:
    "We are a diagnostic assessment center. We do not provide therapy.",
  offices: [
    {
      name: "Marina del Rey",
      street: "4223 Glencoe Ave., Suite C215",
      city: "Marina del Rey, CA 90292",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3308.1980876594735!2d-118.44188650000001!3d33.9874454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2ba88bfac6f99%3A0x1b35c32b5edd5280!2sBizHaus%20Coworking%20%26%20Private%20Offices!5e0!3m2!1sen!2sus!4v1796988765659!5m2!1sen!2sus",
    },
    {
      name: "El Segundo",
      street: "1730 E. Holly Ave.",
      city: "El Segundo, CA 90245",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.798622628073!2d-118.397678!3d33.9205821!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b14c3de7c045%3A0x21793d351917872!2s1730%20E%20Holly%20Ave%2C%20El%20Segundo%2C%20CA%2090245!5e0!3m2!1sen!2sus!4v1796988713821!5m2!1sen!2sus",
    },
  ],
  googleAnalyticsId: "G-HW85H7H8P6",
  // Botpress webchat. Settings copied from the Botpress-hosted config script
  // (files.bpcontent.cloud/.../20260330054847-0Z89JJKZ.js) so the site controls
  // them; colour and light/dark mode are set at load time from the Malibu tokens.
  // Changes made in Botpress Studio's webchat styling no longer apply here.
  botpress: {
    inject: "https://cdn.botpress.cloud/webchat/v3.6/inject.js",
    botId: "e57af076-1a5b-44d8-aeba-f1ba3e5acffd",
    clientId: "ef1081c8-845a-4c83-a76a-063af5b4de7c",
    configuration: {
      version: "v2",
      botName: "BrainWorkup Assistant",
      botAvatar:
        "https://files.bpcontent.cloud/2026/10/12/18/20261012180513-B6FB8QMX.webp",
      botDescription: "How can I help you?",
      website: {
        title: "https://brainworkup.org",
        link: "https://brainworkup.org",
      },
      email: { title: "info@brainworkup.org", link: "info@brainworkup.org" },
      phone: { title: "12134951155", link: "12134951155" },
      termsOfService: {},
      privacyPolicy: {},
      variant: "solid",
      headerVariant: "glass",
      fontFamily: "Actor",
      radius: 2.5,
      feedbackEnabled: false,
      footer: "[by Botpress](https://botpress.com/?from=webchat)",
      allowFileUpload: false,
      storageLocation: "sessionStorage",
      soundEnabled: true,
      proactiveMessageEnabled: false,
      proactiveBubbleMessage: "Need help?",
      proactiveBubbleTriggerType: "afterDelay",
      proactiveBubbleDelayTime: 10,
      conversationHistory: true,
      homePageEnabled: false,
      mainCardEnabled: false,
      conversationStartersEnabled: false,
      conversationStarters: [],
      conversationStartersDisplayStyle: "cards",
    },
  },
  social: {
    github: "https://github.com/brainworkup/brainworkup/",
    twitter: "https://twitter.com/brainworkup/",
    instagram: "https://instagram.com/brainworkup/",
    linkedin: "https://www.linkedin.com/in/joey-trampush-brainworkup/",
  },
} as const;

export const nav = [
  { label: "Dr. Trampush", href: "/joey-trampush/" },
  { label: "Services", href: "/services/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
] as const;
