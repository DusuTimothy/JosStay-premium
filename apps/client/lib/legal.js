import { SUPPORT_EMAIL } from "./contact";

/**
 * Legal / business details shown on the policy pages.
 *
 * Set these in Vercel before launch:
 *   NEXT_PUBLIC_LEGAL_ENTITY_NAME
 *   NEXT_PUBLIC_LEGAL_ENTITY_REGISTRATION   (RC number, if registered)
 *   NEXT_PUBLIC_LEGAL_ADDRESS
 *   NEXT_PUBLIC_LEGAL_JURISDICTION          (defaults to Plateau State, Nigeria)
 *   NEXT_PUBLIC_SUPPORT_EMAIL
 */
export const LEGAL_ENTITY_NAME =
  process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME || "JosStay Premium";

export const LEGAL_ENTITY_REGISTRATION =
  process.env.NEXT_PUBLIC_LEGAL_ENTITY_REGISTRATION || "";

export const LEGAL_ADDRESS =
  process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "Jos, Plateau State, Nigeria";

export const LEGAL_JURISDICTION =
  process.env.NEXT_PUBLIC_LEGAL_JURISDICTION || "Plateau State, Nigeria";

export const LEGAL_LAST_UPDATED = "2 December 2026";

export const LEGAL_CONTACT_EMAIL = SUPPORT_EMAIL;

export const LEGAL_WEBSITE = "https://jos-stay-premium.vercel.app";

export function entityLine() {
  return LEGAL_ENTITY_REGISTRATION
    ? `${LEGAL_ENTITY_NAME} (RC ${LEGAL_ENTITY_REGISTRATION})`
    : LEGAL_ENTITY_NAME;
}
