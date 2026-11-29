import { loadImage } from "./loadImage";

export const drawStudentInfo = async (doc, student, yPos) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const cardWidth = pageWidth - 28;
  const cardHeight = 42;

  // Card container
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.roundedRect(14, yPos, cardWidth, cardHeight, 3, 3, "FD");

  const photoX = 19;
  const photoY = yPos + 5;
  const photoSize = 32;

  let hasPhoto = false;
  if (student.photo) {
    try {
      const base64Img = await loadImage(student.photo);
      doc.addImage(base64Img, "JPEG", photoX, photoY, photoSize, photoSize);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(photoX, photoY, photoSize, photoSize, 2, 2, "S");
      hasPhoto = true;
    } catch (e) {
      console.error("Could not add student photo to PDF", e);
    }
  }

  if (!hasPhoto) {
    doc.setFillColor(224, 231, 255);
    doc.roundedRect(photoX, photoY, photoSize, photoSize, 2, 2, "F");
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(79, 70, 229);
    const initial = String(student.name || "S").trim().charAt(0).toUpperCase();
    doc.text(initial, photoX + photoSize / 2, photoY + 19, { align: "center" });
  }

  const infoX = 57;
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(student.name || "Student", infoX, yPos + 11);

  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 116, 139);
  doc.text(`ID: #${String(student.id || "").slice(0, 8)}`, infoX, yPos + 16.5);

  // Two-column metadata
  const col1LabelX = infoX;
  const col1ValX = infoX + 20;
  const col2LabelX = infoX + 74;
  const col2ValX = infoX + 95;

  const row1Y = yPos + 25.5;
  const row2Y = yPos + 33;

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Class:", col1LabelX, row1Y);
  doc.text("Subject:", col1LabelX, row2Y);
  doc.text("Joined:", col2LabelX, row1Y);
  doc.text("Phone:", col2LabelX, row2Y);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  doc.text(String(student.class || "N/A"), col1ValX, row1Y);
  doc.text(String(student.subject || "N/A"), col1ValX, row2Y);
  doc.text(
    student.join_date
      ? new Date(student.join_date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "N/A",
    col2ValX,
    row1Y
  );
  doc.text(String(student.phone || "N/A"), col2ValX, row2Y);

  return yPos + cardHeight + 10;
};
