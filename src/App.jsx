import React, { useState, useCallback, useEffect } from "react";
import InvoiceForm from "./components/InvoiceForm.jsx";
import InvoicePreview from "./components/InvoicePreview.jsx";
import { defaultInvoice } from "./data/defaultInvoice.js";
import { calculateInvoiceTotals } from "./utils/calculations.js";
import { getCurrentInvoiceNumber } from "./utils/invoiceNumber.js";
import { formatDate } from "./utils/formatters.js";
import "./styles/App.css";

/**
 * App
 * ----
 * Top-level container. Owns the invoice state and toggles between
 * the editor form and the preview/print view.
 *
 * Invoice number flow:
 *  - On mount → fetch current number from Firebase (098 first time)
 *  - After PDF download → InvoicePreview calls handlePdfDownloaded
 *    with the next number; we update state so the UI rolls forward.
 */
export default function App() {
  // ---- STATE ----
  const [invoice, setInvoice] = useState(() =>
    calculateInvoiceTotals(defaultInvoice)
  );
  const [mode, setMode] = useState("preview"); // "edit" | "preview"

  // ---- EFFECT: on mount, sync invoice number from Firebase + today's date ----
  useEffect(() => {
    async function loadInvoiceNumber() {
      const currentNo = await getCurrentInvoiceNumber();
      setInvoice((prev) =>
        calculateInvoiceTotals({
          ...prev,
          invoiceNo: currentNo,
          invoiceDate: formatDate(),
        })
      );
    }
    loadInvoiceNumber();
  }, []);

  // ---- HANDLERS ----
  const handleInvoiceChange = useCallback((updated) => {
    const withTotals = calculateInvoiceTotals(updated);
    setInvoice(withTotals);
  }, []);

  // Called by InvoicePreview AFTER successful PDF download.
  const handlePdfDownloaded = useCallback((nextInvoiceNo) => {
    setInvoice((prev) =>
      calculateInvoiceTotals({ ...prev, invoiceNo: nextInvoiceNo })
    );
  }, []);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "edit" ? "preview" : "edit"));
  }, []);

  return (
    <div className="app">
      <header className="app__header no-print">
        <div>
          <h1 className="app__title">Invoice Generator</h1>
          <p className="app__subtitle">
            Current Invoice #{invoice.invoiceNo} · Edit on the left, preview on the right.
          </p>
        </div>
        <div className="app__actions">
          <button className="btn btn--primary" onClick={toggleMode}>
            {mode === "edit" ? "Hide Editor" : "Edit Invoice"}
          </button>
        </div>
      </header>

      <main className={`app__main app__main--${mode}`}>
        {mode === "edit" && (
          <section className="app__editor no-print">
            <InvoiceForm
              invoice={invoice}
              onChange={handleInvoiceChange}
            />
          </section>
        )}

        <section className="app__preview">
          <InvoicePreview
            invoice={invoice}
            onPdfDownloaded={handlePdfDownloaded}
          />
        </section>
      </main>
    </div>
  );
}
