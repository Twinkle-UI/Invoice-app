import { useState, useCallback } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { generateNextInvoiceNumber } from "../utils/invoiceNumber.js";

/**
 * usePdfExport()
 * --------------
 * Returns:
 *  - downloadPdf(ref, filename, onSuccess): converts DOM ref → PDF → downloads
 *  - isExporting: boolean flag while export is running
 *
 * On successful download, it increments the Firebase counter
 * and calls onSuccess(newNumber) so the UI can update.
 */
export function usePdfExport() {
  const [isExporting, setIsExporting] = useState(false);

  const downloadPdf = useCallback(
    async (ref, filename = "invoice.pdf", onSuccess) => {
      if (!ref?.current) {
        console.error("PDF export: ref is empty");
        return;
      }

      setIsExporting(true);
      try {
        const canvas = await html2canvas(ref.current, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        });

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(filename);

        // ✨ PDF successfully saved → increment counter in Firebase
        const nextNo = await generateNextInvoiceNumber();

        if (nextNo && typeof onSuccess === "function") {
          onSuccess(nextNo);
        }
      } catch (err) {
        console.error("PDF export failed:", err);
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return { downloadPdf, isExporting };
}
