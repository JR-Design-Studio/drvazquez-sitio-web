import type { LegalBlock } from "./aviso-privacidad";

export const PRIVACY_UPDATED_EN =
  "Last updated: December 2026. English translation for reference; the original document is in Spanish.";

/** Our translation of `aviso-privacidad.ts`: keep both in step. Pending legal review. */
export const PRIVACY_SECTIONS_EN: { title: string; blocks: LegalBlock[] }[] = [
  {
    title: "1. Identification of the Owner and Acceptance of the Terms",
    blocks: [
      {
        type: "p",
        text: "This website is owned and operated by the team of Dr. Víctor Manuel Vazquez Brambila, a specialist in Plastic, Aesthetic and Reconstructive Surgery certified by the Mexican Council of Plastic, Aesthetic and Reconstructive Surgery (CMCPER 2479), identified commercially and publicly under the name Dr. Vazquez Plastic."
      },
      {
        type: "subtitle",
        text: "Main office:"
      },
      {
        type: "p",
        text: "Hospital Puerta de Hierro Andares, Office 501, Torre Elite, Zapopan, Jalisco, Mexico."
      },
      {
        type: "p",
        text: "In-person evaluations take place exclusively at the authorized locations indicated in our official channels. By accessing, browsing or submitting information through this website, you (hereinafter, the \"User\") agree to be bound by these Terms and Conditions of Use, as well as by our Privacy Notice. Browsing this site or submitting a contact form does not establish a doctor-patient relationship."
      }
    ]
  },
  {
    title: "2. Informational Scope, Online Evaluation and Medical Disclaimer",
    blocks: [
      {
        type: "p",
        text: "All open-access content published on this website —including texts, articles, guides to surgical and non-surgical procedures, educational materials and automated responses— is for informational and educational purposes only. Such content does not in itself constitute medical advice, diagnosis, prognosis or a treatment recommendation."
      },
      {
        type: "subtitle",
        text: "Online evaluations:"
      },
      {
        type: "p",
        text: "Unlike general browsing of the site, in online evaluation consultations formally scheduled through our authorized channels, Dr. Víctor Manuel Vazquez Brambila does provide preliminary, personalized medical guidance and recommendations for the patient, provided that the patient’s complete medical history and the requested photographs have been received and reviewed. These recommendations are subject to confirmation through an in-person physical examination prior to any surgical procedure or treatment, at which time eligibility, specific risks, contraindications and the recovery plan are definitively determined."
      },
      {
        type: "p",
        text: "The web forms, messaging links and social media channels associated with Dr. Vazquez Plastic are not set up to handle medical emergencies. In an emergency, go immediately to the nearest hospital emergency department or call your local emergency numbers."
      }
    ]
  },
  {
    title: "3. Before and After Galleries, Testimonials and Variability of Results",
    blocks: [
      {
        type: "p",
        text: "The before and after photographs, clinical videos, case studies and testimonials published on this website and in the official channels of Dr. Vazquez Plastic are for informational and illustrative purposes only. The graphic material corresponds to real patients treated by Dr. Víctor Manuel Vazquez Brambila or to authorized references, and is shared under the corresponding protocols and authorizations."
      },
      {
        type: "p",
        text: "Each patient has a different anatomy, tissue quality, metabolism, habits and healing process; results therefore vary from person to person, and neither identical outcomes nor the absence of risks, asymmetries or subsequent touch-ups is guaranteed. The images do not constitute a promise of results, nor do they replace individualized evaluation during the consultation."
      },
      {
        type: "p",
        text: "The testimonials and experiences shared reflect personal perceptions at a particular moment in their progress and should not be interpreted as a guarantee of a similar clinical experience."
      }
    ]
  },
  {
    title: "4. Scheduling, Payments, Rescheduling and Cancellations",
    blocks: [
      {
        type: "p",
        text: "Through the scheduling tool available on this website, the User may select and confirm a date and time only for:"
      },
      {
        type: "list",
        items: [
          "In-person evaluations, and",
          "Non-surgical treatments available in the site’s catalog."
        ]
      },
      {
        type: "p",
        text: "The chosen date and time will be reserved and confirmed only after the corresponding payment has been completed and validated. Submitting contact forms or initial messages without payment does not generate automatic holds or reserve a place in the schedule."
      },
      {
        type: "subtitle",
        text: "Surgical procedures:"
      },
      {
        type: "p",
        text: "Surgery dates and operating room quotes are not scheduled or paid for directly on the website. They are determined and scheduled on a personalized basis only after an in-person or online medical evaluation, under the terms and conditions that the Dr. Vazquez Plastic team provides in writing."
      },
      {
        type: "subtitle",
        text: "Rescheduling, tolerance and cancellations:"
      },
      {
        type: "p",
        text: "The specific conditions for late arrival, minimum notice for rescheduling at no cost, cancellations and, where applicable, refunds will be shown before payment is completed and/or confirmed in writing in the appointment confirmation email or message."
      },
      {
        type: "subtitle",
        text: "Out-of-town and international patients:"
      },
      {
        type: "p",
        text: "Those traveling from another city or country to be treated at Hospital Puerta de Hierro Andares, Office 501, Torre Elite, Zapopan, Jalisco, are responsible for arranging and covering their own travel, lodging, meal and companion expenses, as well as for completing the preoperative tests, recommended length of stay and applicable immigration or health requirements."
      }
    ]
  },
  {
    title: "5. Intellectual Property",
    blocks: [
      {
        type: "p",
        text: "All intellectual property rights in this website and its content —including, by way of example and without limitation, texts, informational guides, logos, distinctive signs, the name Dr. Vazquez Plastic, clinical before and after photographs, videos, graphic designs, interfaces, source code and downloadable material— are the exclusive property of Dr. Víctor Manuel Vazquez Brambila or are used under the corresponding licenses and authorizations."
      },
      {
        type: "p",
        text: "The reproduction, copying, downloading, distribution, modification, publication, transmission, commercial use or automated extraction (scraping) of any content of this website without the owner’s prior written authorization is strictly prohibited. Unauthorized use of this material or of the professional image of Dr. Víctor Manuel Vazquez Brambila may give rise to the corresponding legal action."
      }
    ]
  },
  {
    title: "6. Acceptable Use, Site Availability and Third-Party Links",
    blocks: [
      {
        type: "p",
        text: "The User agrees to use this website lawfully, respectfully and in good faith, refraining from:"
      },
      {
        type: "list",
        items: [
          "Providing false or incomplete information, or third parties’ information without authorization, in contact forms, evaluation questionnaires or appointment bookings.",
          "Attempting to breach the security of the site, interfering with its operation, sending mass automated submissions (spam) or accessing linked systems, data or accounts without authorization.",
          "Using the name or image of Dr. Víctor Manuel Vazquez Brambila or of Dr. Vazquez Plastic for deceptive purposes, unauthorized promotions or impersonation."
        ]
      },
      {
        type: "subtitle",
        text: "Availability and technical limitation:"
      },
      {
        type: "p",
        text: "The owner endeavors to keep the site operational and up to date, but does not guarantee uninterrupted availability or availability free of technical errors, network failures, maintenance interruptions or outages of external services."
      },
      {
        type: "subtitle",
        text: "Third-party links and tools:"
      },
      {
        type: "p",
        text: "This site may integrate or link to external platforms (such as social networks, maps, payment gateways, scheduling systems or messaging). These services are operated by third parties unrelated to Dr. Vazquez Plastic, and the owner therefore assumes no responsibility for their policies, availability, content or technical practices."
      }
    ]
  },
  {
    title: "7. Privacy, Data Protection and Use of Photographs",
    blocks: [
      {
        type: "p",
        text: "The processing of the personal data and sensitive personal data that the User provides through this website is governed by our Privacy Notice, in compliance with Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP) and other regulations applicable in Mexico."
      },
      {
        type: "subtitle",
        text: "Purpose of contact data:"
      },
      {
        type: "p",
        text: "The personal data entered in contact forms, quote requests or linked channels is used exclusively to send the information requested by the User and to follow up on their request. Such data will not be used for other purposes or shared with third parties unrelated to the service requested."
      },
      {
        type: "subtitle",
        text: "Confidentiality and medical use of photographs:"
      },
      {
        type: "p",
        text: "The clinical photographs that the User voluntarily sends through our forms or the official channels of Dr. Vazquez Plastic will be treated as confidential information and used solely for medical and clinical evaluation purposes by Dr. Víctor Manuel Vazquez Brambila and his authorized clinical team. Should any use other than medical evaluation be required (for example, educational, academic or illustrative purposes on social media or the website), the patient will be notified in advance and their authorization will be requested through a special written consent."
      }
    ]
  },
  {
    title: "8. Modifications, Governing Law and Jurisdiction",
    blocks: [
      {
        type: "subtitle",
        text: "Updates to the Terms:"
      },
      {
        type: "p",
        text: "Dr. Víctor Manuel Vazquez Brambila reserves the right to modify, update or replace these Terms and Conditions of Use at any time to reflect changes in the services offered, scheduling processes or applicable legal provisions. Modifications will take effect upon publication on this website, with the date of the latest update indicated at the top of the document. Continued use of the site after such changes implies acceptance of the updated terms."
      },
      {
        type: "subtitle",
        text: "Governing law and jurisdiction:"
      },
      {
        type: "p",
        text: "These Terms and Conditions are governed by and interpreted in accordance with the laws in force in the United Mexican States. For any controversy, interpretation or dispute arising from access to or use of this website or the services contracted through it, the parties expressly submit to the jurisdiction of the competent courts in the Guadalajara Metropolitan Area (Zapopan/Guadalajara), Jalisco, Mexico, waiving any other jurisdiction to which they may be entitled by reason of their present or future domicile."
      }
    ]
  }
];
