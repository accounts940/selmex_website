/**
 * People shown on the website.
 *  - leaders: About page, "Our leadership" (large cards)
 *  - team:    About page, "Our team" (small cards, photo beside the name)
 *  - contacts: Contact page. Leaders with an email first, then everyone marked sales: true, then others with an email.
 * Leave a list empty and its section is hidden.
 *
 * photo:         optional. Put the picture in public/team/ and write e.g. "/team/swati-gupta.webp" (square, face centred).
 *                Without a photo, the person's initials are shown in the photo space.
 * qualification: optional. The line is kept free in the design until it is filled in.
 * phone / emails: optional. Shown on that person's card on the Contact page only.
 */
export type Person = {
  name: string;
  roles: string[]; // one or two positions, each shown on its own line
  qualification?: string;
  photo?: string;
  phone?: string;
  emails?: string[];
  sales?: boolean;
};

export const leaders: Person[] = [
  { name: "Swati Gupta", roles: ["Founder"], qualification: "MBA, Faculty of Management Studies (FMS), University of Delhi" },
  { name: "Nitish Gupta", roles: ["Managing Director"], qualification: "BBA, Guru Gobind Singh Indraprastha University", emails: ["nitish@foamtapes.in", "md@selmex.in"] },
];

export const team: Person[] = [
  { name: "Hanumant Singh", roles: ["General Manager", "Head Sales Manager"], photo: "/team/hanumant-singh.webp", emails: ["sales@foamtapes.in"], sales: true },
  { name: "Shivanand Goand", roles: ["Assistant General Manager", "Head Production Manager"], photo: "/team/shivanand-goand.webp", emails: ["info@foamtapes.in"] },
  { name: "Manjeet Singh", roles: ["Senior Sales Executive"], photo: "/team/manjeet-singh.webp", emails: ["admin@foamtapes.in"], sales: true },
  { name: "Pradeep Tiwari", roles: ["Senior Sales Executive"], photo: "/team/pradeep-tiwari.webp", emails: ["sales@selmex.in"], sales: true },
  { name: "Preeti", roles: ["Senior Sales Executive"], emails: ["rsm@foamtapes.in"], sales: true },
  { name: "Vipin Yadav", roles: ["Executive Assistant", "Purchase Executive"], photo: "/team/vipin-yadav.webp" },
];

export const contacts: Person[] = [
  ...leaders.filter((p) => p.emails),
  ...team.filter((p) => p.sales),
  ...team.filter((p) => !p.sales && p.emails),
];

/** "Mr. Rajesh Kumar Sharma" -> "RS", "Preeti" -> "P" */
export const initials = (name: string) => {
  const w = name.replace(/\b(mr|mrs|ms|dr|shri|smt)\.?\s+/gi, "").trim().split(/\s+/);
  return ((w[0]?.[0] ?? "") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
