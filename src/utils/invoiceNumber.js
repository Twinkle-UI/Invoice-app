import { doc, runTransaction, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase.js";

/**
 * invoiceNumber.js (Firebase version)
 * ------------------------------------
 * Manages invoice numbers via Firebase Firestore.
 * Synced across all devices, browsers, and users in real-time.
 *
 * Document path: counters/invoice → { value: 98 }
 * Uses atomic transaction → no duplicate numbers even with concurrent users.
 */

const COUNTER_DOC = doc(db, "counters", "invoice");
const STARTING_NUMBER = 98;
const PAD_LENGTH = 3;

/**
 * getCurrentInvoiceNumber()
 * Reads current number from Firestore (does NOT increment).
 * Creates the document with starting value if it doesn't exist.
 */
export async function getCurrentInvoiceNumber() {
  try {
    const snap = await getDoc(COUNTER_DOC);

    if (!snap.exists()) {
      await setDoc(COUNTER_DOC, { value: STARTING_NUMBER });
      return formatNumber(STARTING_NUMBER);
    }

    return formatNumber(snap.data().value);
  } catch (err) {
    console.error("Failed to read invoice number:", err);
    return formatNumber(STARTING_NUMBER);
  }
}

/**
 * generateNextInvoiceNumber()
 * Called AFTER a successful PDF download.
 * Uses Firestore transaction → guaranteed atomic, safe for concurrent calls.
 */
export async function generateNextInvoiceNumber() {
  try {
    const newNumber = await runTransaction(db, async (tx) => {
      const snap = await tx.get(COUNTER_DOC);
      const current = snap.exists() ? snap.data().value : STARTING_NUMBER;
      const next = current + 1;
      tx.set(COUNTER_DOC, { value: next });
      return next;
    });
    return formatNumber(newNumber);
  } catch (err) {
    console.error("Failed to increment invoice number:", err);
    return null;
  }
}

/**
 * formatNumber(n) → "098", "099", "100", "101"
 */
function formatNumber(n) {
  return String(n).padStart(PAD_LENGTH, "0");
}
