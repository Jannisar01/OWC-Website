// Everything still waiting on a decision lives here. See README.
export const FORM_ENDPOINT = ""; // Formspree-style POST URL, e.g. "https://formspree.io/f/abcdwxyz". Both forms post here with a "form" field.
export const CONTACT_EMAIL = "[CONTACT_EMAIL]";
export const MASCOT_NAME = "[Mascot Name]";

// From the Green County Smiles volunteer registration form (v4).
export const SCHOOLS = {
  Monroe: ["Abe Lincoln", "Northside", "Parkside", "St. Victor"],
  County: ["Juda", "New Glarus", "Brodhead", "Albany", "Monticello", "Argyle", "Black Hawk", "Pecatonica"],
};
export const FRIDAYS = ["Feb 5, 2027", "Feb 12, 2027", "Feb 19, 2027", "Feb 26, 2027"];
// Map pin order: the Home list numbers towns the same way.
export const MAP_ORDER = ["Monroe", ...SCHOOLS.County];
