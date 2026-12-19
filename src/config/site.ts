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
  // The contact page's form posts straight to the same Google Form, so answers keep
  // landing in the same response sheet. Names are the form's entry ids: in the form
  // editor, a question's menu > Pre-filled link shows them.
  inquiryForm: {
    action:
      "https://docs.google.com/forms/d/e/1FAIpQLSduQNZuSL27eeF8etEeKnLYg0WgFWN-5BaAwapsS4paUzcuZg/formResponse",
    fields: {
      firstName: "entry.2005620554",
      lastName: "entry.1803977352",
      email: "entry.1045781291",
      phone: "entry.1166974658",
      message: "entry.839337160",
    },
  },
  serviceArea: "Serving all of Southern California",
  ages: "ages 5 through adult",
  disclaimer:
    "We are a diagnostic assessment center. We do not provide therapy.",
  offices: [
    {
      name: "Marina del Rey",
      street: "4223 Glencoe Ave., Suite C215",
      city: "Marina del Rey, CA 90292",
    },
    {
      name: "El Segundo",
      street: "1730 E. Holly Ave.",
      city: "El Segundo, CA 90245",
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
