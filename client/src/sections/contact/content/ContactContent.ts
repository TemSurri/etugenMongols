import { socialLinks } from "../../../media/socialLinks";
export const COPY = {
  en: {
    title: "Contact",
    description:
      "Have a question, idea, or want to get involved? We would be glad to hear from you.",

    formTitle: "Send a message",
    formNotice:
      "Use the form below to send us your question or idea.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    messageLabel: "Message",
    messagePlaceholder: "How can we help?",
    submit: "Send message",

    socialTitle: "Connect with us",
    socialDescription: "Follow along for community activities, announcements, and upcoming events. Find us on Facebook and LinkedIn to stay connected with Etugen Mongols.",
    facebook: "Facebook",
    facebookAction: "Visit our Facebook",
    linkedin: "LinkedIn",
    linkedinAction: "Visit our LinkedIn",

    facebookUrl: socialLinks.facebook,
    linkedinUrl: socialLinks.linkedin,
  },

  mn: {
    title: "Холбоо барих",
    description:
      "Асуух зүйл, санал эсвэл хамтран ажиллах хүсэлтэй байна уу? Бид тантай холбогдохдоо баяртай байх болно.",

    formTitle: "Зурвас илгээх",
    formNotice:
      "Доорх маягтаар асуулт, саналаа бидэнд илгээгээрэй.",
    nameLabel: "Нэр",
    namePlaceholder: "Таны нэр",
    emailLabel: "Имэйл",
    emailPlaceholder: "you@example.com",
    messageLabel: "Зурвас",
    messagePlaceholder: "Бид танд хэрхэн туслах вэ?",
    submit: "Зурвас илгээх",

    socialTitle: "Бидэнтэй холбоотой байгаарай",
    socialDescription: "Хамт олны үйл ажиллагаа, шинэ мэдээ болон удахгүй болох арга хэмжээний мэдээллийг хүлээн аваарай. Facebook, LinkedIn дээр биднийг дагаж, Этүгэн Монголчуудтай холбоотой байгаарай.",
    facebook: "Facebook",
    facebookAction: "Facebook хуудсыг үзэх",
    linkedin: "LinkedIn",
    linkedinAction: "LinkedIn хуудсыг үзэх",

    facebookUrl: socialLinks.facebook,
    linkedinUrl: socialLinks.linkedin,
  },
} as const;
