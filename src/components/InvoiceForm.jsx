import React from "react";
import { useInvoiceItems } from "../hooks/useInvoiceItems.js";
import {
  toDateInputValue,
  fromDateInputValue,
} from "../utils/formatters.js";
import "../styles/InvoiceForm.css";

/**
 * InvoiceForm
 * -----------
 * The editable form panel. Receives the invoice via props and emits
 * updates through onChange. Stateless w.r.t. invoice data — all state
 * lives in the parent (App).
 */
export default function InvoiceForm({ invoice, onChange }) {
  // Generic field updater - supports "field" or "nested.field"
  const setField = (path, value) => {
    const parts = path.split(".");
    const next = { ...invoice };

    if (parts.length === 1) {
      next[parts[0]] = value;
    } else {
      next[parts[0]] = { ...next[parts[0]], [parts[1]]: value };
    }
    onChange(next);
  };

  // Items managed via custom hook
  const { addItem, removeItem, updateItem } = useInvoiceItems(
    invoice.items,
    (newItems) => onChange({ ...invoice, items: newItems })
  );

  return (
    <div className="form">
      <h2 className="form__heading">Invoice Details</h2>

      {/* Basic info */}
      <FormSection title="Basic Info">
        <Field
          label="Invoice No"
          value={invoice.invoiceNo}
          readOnly
          hint="Auto-generated. Updates after PDF download."
        />
        <Field
          label="Invoice Date"
          type="date"
          value={toDateInputValue(new Date(invoice.invoiceDate))}
          onChange={(v) => setField("invoiceDate", fromDateInputValue(v))}
        />
        <Field
          label="Status"
          value={invoice.status}
          onChange={(v) => setField("status", v)}
        />
      </FormSection>

      {/* Billed By — fixed, can't be edited */}
      <FormSection title="Billed By">
        <Field
          label="Name"
          value={invoice.billedBy.name}
          readOnly
        />
        <Field
          label="Address"
          value={invoice.billedBy.address}
          textarea
          readOnly
        />
        <Field
          label="GSTIN"
          value={invoice.billedBy.gstin}
          readOnly
        />
        <Field
          label="PAN"
          value={invoice.billedBy.pan}
          readOnly
          hint="Billed By details are fixed for your company."
        />
      </FormSection>

      {/* Billed To — student details */}
      <FormSection title="Billed To">
        <Field
          label="Name"
          value={invoice.billedTo.name}
          onChange={(v) => setField("billedTo.name", v)}
        />
         <Field
          label="Address"
          value={invoice.billedTo.address}
          onChange={(v) => setField("billedTo.address", v)}
          textarea
        />
        <Field
          label="Degree"
          value={invoice.billedTo.degree}
          onChange={(v) => setField("billedTo.degree", v)}
        />
        <Field
          label="Course / Branch"
          value={invoice.billedTo.course}
          onChange={(v) => setField("billedTo.course", v)}
        />
      </FormSection>

      {/* Items */}
      <FormSection title="Items">
        {invoice.items.map((item, idx) => (
          <div className="form__item-row" key={item.id}>
            <div className="form__item-head">
              <strong>Item #{idx + 1}</strong>
              {invoice.items.length > 1 && (
                <button
                  type="button"
                  className="btn btn--danger btn--sm"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              )}
            </div>
            <Field
              label="Title"
              value={item.title}
              onChange={(v) => updateItem(item.id, "title", v)}
            />
            <div className="form__grid-3">
              <Field
                label="GST %"
                type="number"
                value={item.gstRate}
                onChange={(v) =>
                  updateItem(item.id, "gstRate", parseFloat(v) || 0)
                }
              />
              <Field
                label="Qty"
                type="number"
                value={item.qty}
                onChange={(v) =>
                  updateItem(item.id, "qty", parseFloat(v) || 0)
                }
              />
              <Field
                label="Rate (₹)"
                type="number"
                value={item.rate}
                onChange={(v) =>
                  updateItem(item.id, "rate", parseFloat(v) || 0)
                }
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn btn--ghost btn--full"
          onClick={addItem}
        >
          + Add Item
        </button>
      </FormSection>

      {/* Bank — fixed, can't be edited */}
      <FormSection title="Bank Details">
        <Field
          label="Account Name"
          value={invoice.bank.accountName}
          readOnly
        />
        <Field
          label="Account Number"
          value={invoice.bank.accountNumber}
          readOnly
        />
        <Field
          label="IFSC"
          value={invoice.bank.ifsc}
          readOnly
        />
        <Field
          label="SWIFT Code"
          value={invoice.bank.swift}
          readOnly
        />
        <Field
          label="Bank Name"
          value={invoice.bank.bank}
          readOnly
          hint="Bank details are fixed for your company."
        />
      </FormSection>
    </div>
  );
}

/* ---------- Sub-components ---------- */

function FormSection({ title, children }) {
  return (
    <fieldset className="form__section">
      <legend className="form__legend">{title}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  textarea = false,
  readOnly = false,
  hint,
}) {
  return (
    <label className="form__field">
      <span className="form__label">
        {label}
        {readOnly && <span className="form__lock"> 🔒</span>}
      </span>
      {textarea ? (
        <textarea
          className="form__textarea"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          rows={3}
          readOnly={readOnly}
        />
      ) : (
        <input
          className={`form__input ${readOnly ? "form__input--readonly" : ""}`}
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
        />
      )}
      {hint && <span className="form__hint">{hint}</span>}
    </label>
  );
}
