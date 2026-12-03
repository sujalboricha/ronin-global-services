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
    {
    slug: "crm-management",
    name: "CRM Management",
    summary: "Keeping customer records organised and up to date.",
    intro:
      "CRM management means maintaining the customer records your business relies on, so information stays accurate and easy to find.",
    covers: [
      "Maintaining customer records",
      "Updating contact and interaction details",
      "Keeping information consistent across your team",
    ],
  },
  {
    slug: "appointment-scheduling",
    name: "Appointment Scheduling",
    summary: "Arranging and managing customer appointments.",
    intro:
      "Appointment scheduling covers arranging, confirming and changing appointments with your customers on your behalf.",
    covers: [
      "Scheduling appointments with customers",
      "Confirming and rescheduling appointments",
      "Keeping appointment details organised",
    ],
  },
];
