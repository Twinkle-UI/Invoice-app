import React, { useRef } from "react";
import { formatINR, formatINRShort } from "../utils/formatters.js";
import { usePdfExport } from "../hooks/usePdfExport.js";
import "../styles/InvoicePreview.css";

/**
 * InvoicePreview
 * --------------
 * Renders the invoice in print/PDF style.
 * Includes Print + Download PDF buttons.
 *
 * Props:
 *   - invoice           : invoice object with calculated totals
 *   - onPdfDownloaded   : callback fired with new invoice number after PDF save
 */
export default function InvoicePreview({ invoice, onPdfDownloaded }) {
  const printRef = useRef(null);
  const { downloadPdf, isExporting } = usePdfExport();

  // Safety guard - if totals haven't been calculated yet, show fallback
  if (!invoice?.totals) {
    return (
      <div className="preview" style={{ padding: 40, textAlign: "center", color: "#5a6675" }}>
        Loading invoice...
      </div>
    );
  }

  const handlePrint = () => window.print();
  const handleDownload = () =>
    downloadPdf(
      printRef,
      `Invoice-${invoice.invoiceNo.replace(/\//g, "-")}.pdf`,
      onPdfDownloaded
    );

  return (
    <div className="preview">
      <div className="preview__actions no-print">
        <button className="btn btn--ghost" onClick={handlePrint}>
          Print
        </button>
        <button
          className="btn btn--primary"
          onClick={handleDownload}
          disabled={isExporting}
        >
          {isExporting ? "Generating PDF..." : "Download PDF"}
        </button>
      </div>

      <div className="sheet" ref={printRef}>
        {/* Header */}
        <header className="sheet__header">
          <div>
            <div className="sheet__title-row">
              <h1 className="sheet__title">Invoice</h1>
              {invoice.status && (
                <span className="sheet__badge">{invoice.status}</span>
              )}
            </div>
            <MetaRow label="Invoice No #" value={invoice.invoiceNo} />
            <MetaRow label="Invoice Date" value={invoice.invoiceDate} />
          </div>

          <div className="sheet__brand">
            {invoice.brand.logo ? (
              <img
                src={invoice.brand.logo}
                alt={`${invoice.brand.name} logo`}
                className="sheet__brand-logo"
              />
            ) : (
              <>
                <div className="sheet__brand-name">{invoice.brand.name}</div>
                <div className="sheet__brand-sub">{invoice.brand.sub}</div>
              </>
            )}
          </div>
        </header>

        {/* Parties */}
        <section className="parties">
          <PartyCard title="Billed By" party={invoice.billedBy} />
          <PartyCard title="Billed To" party={invoice.billedTo} />
        </section>

        {/* Items table */}
        <section className="items-section">
          <table className="items-table">
            <thead>
              <tr>
                <th style={{ width: "4%" }}></th>
                <th style={{ textAlign: "left", width: "28%" }}>Item</th>
                <th>GST Rate</th>
                <th>Hours/Item</th>
                <th style={{ textAlign: "right" }}>Rate</th>
                <th style={{ textAlign: "right" }}>Amount</th>
                <th style={{ textAlign: "right" }}>CGST</th>
                <th style={{ textAlign: "right" }}>SGST</th>
                <th style={{ textAlign: "right" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}.</td>
                  <td className="items-table__title">{item.title}</td>
                  <td style={{ textAlign: "center" }}>{item.gstRate}%</td>
                  <td style={{ textAlign: "center" }}>{item.qty}</td>
                  <td style={{ textAlign: "right" }}>
                    {formatINRShort(item.rate)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {formatINR(item.amount)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {formatINR(item.cgst)}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {formatINR(item.sgst)}
                  </td>
                  <td
                    style={{ textAlign: "right" }}
                    className="items-table__total"
                  >
                    {formatINR(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Bank + totals */}
        <section className="footer-grid">
          <div className="footer-grid__left">
            <p className="in-words">
              <strong>Total (in words):</strong> {invoice.totals.inWords}
            </p>

            <div className="bank-card">
              <h3>Bank Details</h3>
              <BankRow label="Account Name" value={invoice.bank.accountName} />
              <BankRow
                label="Account Number"
                value={invoice.bank.accountNumber}
              />
              <BankRow label="IFSC" value={invoice.bank.ifsc} />
              <BankRow label="SWIFT Code" value={invoice.bank.swift} />
              <BankRow label="Bank" value={invoice.bank.bank} />
            </div>
          </div>

          <div className="footer-grid__right">
            <TotalRow label="Amount" value={formatINR(invoice.totals.amount)} />
            <TotalRow label="CGST" value={formatINR(invoice.totals.cgst)} />
            <TotalRow label="SGST" value={formatINR(invoice.totals.sgst)} />
            <div className="grand-total">
              <span>Total (INR)</span>
              <strong>{formatINR(invoice.totals.total)}</strong>
            </div>
          </div>
        </section>

        <footer className="sheet__footer">
          This is an electronically generated document, no signature is required.
        </footer>
      </div>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function MetaRow({ label, value }) {
  return (
    <div className="sheet__meta-row">
      <span className="sheet__meta-label">{label}</span>
      <span className="sheet__meta-value">{value}</span>
    </div>
  );
}

/**
 * PartyCard - smart component that renders either:
 *  - Corporate format (Billed By): address + GSTIN + PAN
 *  - Student format (Billed To): degree + course
 */
function PartyCard({ title, party }) {
  return (
    <div className="party">
      <h3 className="party__title">{title}</h3>

      {party.logo && (
        <div className="party__logo-wrap">
          <img
            src={party.logo}
            alt={`${party.name} logo`}
            className="party__logo"
          />
        </div>
      )}

      <div className="party__name">{party.name}</div>
       {party.address && (
        <div className="party__address">{party.address}</div>
      )}

      {/* Student-style fields (Billed To) */}
      {party.degree && (
        <div className="party__address"><strong>{party.degree}</strong></div>
      )}
      {party.course && (
        <div className="party__address"><strong>{party.course}</strong></div>
      )}

      {/* Corporate-style fields (Billed By) */}
     
      {party.gstin && (
        <div className="party__meta">
          <strong>GSTIN:</strong> {party.gstin}
        </div>
      )}
      {party.pan && (
        <div className="party__meta">
          <strong>PAN:</strong> {party.pan}
        </div>
      )}
    </div>
  );
}

function BankRow({ label, value }) {
  return (
    <div className="bank-card__row">
      <span className="bank-card__label">{label}</span>
      <span className="bank-card__value">{value}</span>
    </div>
  );
}

function TotalRow({ label, value }) {
  return (
    <div className="total-row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
