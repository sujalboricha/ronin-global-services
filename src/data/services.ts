// =========================================================
// SERVICES — the four confirmed services. Do not add others.
// All wording below is DRAFT placeholder copy: generic
// definitions only, no claims. Replace with approved
// descriptions from the company.
// =========================================================

export interface Service {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  covers: string[];
}

export const services: Service[] = [
  {
    slug: "chat-support",
    name: "Chat Support",
    summary: "Handling customer conversations through chat.",
    intro:
      "Chat support gives your customers a direct way to ask questions and get help through a chat channel.",
    covers: [
      "Answering customer questions through chat",
      "Guiding customers to the right information or team",
      "Following up on conversations that need more attention",
    ],
  },
  {
    slug: "email-support",
    name: "Email Support",
    summary: "Managing and responding to customer email.",
    intro:
      "Email support covers reading, organising and replying to the messages your customers send to your business.",
    covers: [
      "Reading and responding to customer emails",
      "Sorting messages by topic and urgency",
      "Following up on open requests",
    ],
  },
];
