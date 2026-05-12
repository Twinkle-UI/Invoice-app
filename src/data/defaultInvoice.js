/**
 * Default invoice data for Skillsilo E-Learnings.
 * Used as the initial state of the app.
 *
 * - invoiceNo: filled at runtime from Firebase (counter starts at 098)
 * - invoiceDate: filled at runtime with today's date
 * - billedBy + bank: company's fixed info (readonly in form)
 * - billedTo: editable client (student) details
 * - items: editable line items
 */
import skillsiloLogo from "../assets/skillsilo-logo.webp";
import { formatDate } from "../utils/formatters.js";

export const defaultInvoice = {
  status: "Paid",
  invoiceNo: "098", // overridden by Firebase counter on mount
  invoiceDate: formatDate(), // today's date

  brand: {
    name: "SKILLSILO",
    sub: "E-LEARNINGS",
    logo: skillsiloLogo, // top-right logo
  },

  billedBy: {
    name: "SKILLSILO E-LEARNINGS PRIVATE LIMITED",
    address:
      "OFFICE NO 409 4TH FLOOR CLOUD 9 VAISHALI, Ghaziabad, Uttar Pradesh, India - 201010",
    gstin: "09ABICS8194D1ZV",
    pan: "ABICS8194D",
    logo: null,
  },

  // Student / client details — editable
  billedTo: {
    name: "Twinkle Kumar",
     address: "Delhi, India",
    degree: "B.Tech",
    course: "Computer Science Engg.",
  },

  items: [
    {
      id: 1,
      title: "Milestone 1 Completion",
      gstRate: 18,
      qty: 1,
      rate: 207000,
    },
  ],

  // Fixed bank details — readonly in form
  bank: {
    accountName: "Skillsilo E-Learnings Private Limited",
    accountNumber: "10096111126",
    ifsc: "IDFB0020146",
    swift: "IDFBINBBMUM",
    bank: "IDFC FIRST",
  },
};
