export const drawHeader = (doc, title, subtitle, bgColor = [15, 23, 42]) => {
  const pageWidth = doc.internal.pageSize.getWidth();

  // Top indigo accent strip
  doc.setFillColor(79, 70, 229);
  doc.rect(0, 0, pageWidth, 3, "F");

  // Main dark slate header block
  doc.setFillColor(bgColor[0], bgColor[1], bgColor[2]);
  doc.rect(0, 3, pageWidth, 33, "F");

  // Brand tag
  doc.setTextColor(165, 180, 252);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("TUITION BD", 14, 12);

  // Report title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(title, 14, 22);

  // Subtitle / generated date
  doc.setTextColor(203, 213, 225);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  const dateText =
    subtitle ||
    `Generated on ${new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })}`;
  doc.text(dateText, 14, 29);
};

export const drawSectionTitle = (doc, title, yPos) => {
  doc.setFillColor(79, 70, 229);
  doc.roundedRect(14, yPos - 3.5, 2.5, 4.5, 0.8, 0.8, "F");
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text(title, 19, yPos);
};

export const drawFooter = (doc) => {
  const pageCount = doc.internal.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(14, pageHeight - 14, pageWidth - 14, pageHeight - 14);

    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(148, 163, 184);
    doc.text("Tuition BD • tuition.mnr.bd", 14, pageHeight - 8.5);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - 14, pageHeight - 8.5, {
      align: "right",
    });
  }
};
