import { jsPDF } from 'jspdf';
import { EXACT_STUDY_GUIDE_TEXT } from '../data/rulesText';

export function generateDrivingRulesPDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner - Brand-Free & Neutral Blue
  doc.setFillColor(30, 58, 138); // Deep Navy Blue #1E3A8A
  doc.rect(0, 0, pageWidth, 26, 'F');

  // Title: Purely educational, strictly brand-free
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('DRIVING RULES & REGULATIONS STUDY GUIDE', margin, 13);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(219, 234, 254);
  doc.text('Rules of the Road Regulations, 1989 & Motor Vehicles Act Statutory Notes', margin, 20);

  let cursorY = 34;

  // Document Info Box - Brand-free & Contact-free
  doc.setFillColor(240, 246, 255);
  doc.setDrawColor(191, 219, 254);
  doc.roundedRect(margin, cursorY, contentWidth, 16, 2, 2, 'FD');
  
  doc.setFontSize(8.5);
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'bold');
  doc.text('EDUCATIONAL STUDY MATERIAL - MIZO DRIVING RULES & REGULATIONS', margin + 4, cursorY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('Prepared for driving test candidates, learner license revision, and road safety awareness.', margin + 4, cursorY + 11.5);

  cursorY += 22;

  // Split and process the exact text lines
  const lines = EXACT_STUDY_GUIDE_TEXT.split('\n');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i].trim();
    if (!rawLine) {
      cursorY += 3;
      continue;
    }

    const isHeader = rawLine.startsWith('LIRTHEI') || 
                     rawLine.startsWith('RULES OF THE ROAD') || 
                     rawLine.startsWith('Hrilhfiahna') ||
                     rawLine.startsWith('LIRTHEI PARK LOHNA') ||
                     rawLine.startsWith('LIRTHEI KHALHTU ZAWNG ZAWNG TEN') ||
                     rawLine.startsWith('LIRTHEI KHALH LAIA HRIAT TUR PAWIMAWH');

    const isSectionNumber = /^\d+\./.test(rawLine) || /^\*{1,3}\s*\d+/.test(rawLine);

    if (isHeader) {
      cursorY += 4;
      if (cursorY > pageHeight - 25) {
        doc.addPage();
        addHeaderFooter(doc, pageWidth, pageHeight, margin);
        cursorY = 25;
      }
      doc.setFillColor(224, 238, 255);
      doc.rect(margin, cursorY - 4, contentWidth, 7, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(29, 78, 216);
      doc.text(rawLine, margin + 2, cursorY + 1);
      cursorY += 7;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
    } else if (isSectionNumber) {
      cursorY += 3;
      if (cursorY > pageHeight - 20) {
        doc.addPage();
        addHeaderFooter(doc, pageWidth, pageHeight, margin);
        cursorY = 25;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(30, 58, 138);
      const splitLines = doc.splitTextToSize(rawLine, contentWidth);
      doc.text(splitLines, margin, cursorY);
      cursorY += (splitLines.length * 4.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
    } else {
      const splitLines = doc.splitTextToSize(rawLine, contentWidth);
      if (cursorY + (splitLines.length * 4.2) > pageHeight - 20) {
        doc.addPage();
        addHeaderFooter(doc, pageWidth, pageHeight, margin);
        cursorY = 25;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(51, 65, 85);
      doc.text(splitLines, margin, cursorY);
      cursorY += (splitLines.length * 4.2) + 1;
    }
  }

  // Add footer to first page as well
  addHeaderFooter(doc, pageWidth, pageHeight, margin);

  // Save the PDF - brand-free filename
  doc.save('Driving_Rules_And_Regulations_Study_Guide.pdf');
}

function addHeaderFooter(doc: jsPDF, pageWidth: number, pageHeight: number, margin: number) {
  // Footer - Strictly brand-free and email-free
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
  
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Rules of the Road Regulations 1989 & Motor Vehicles Act Study Handbook', margin, pageHeight - 7);
  doc.text(`Page ${(doc as any).internal.getCurrentPageInfo().pageNumber}`, pageWidth - margin - 12, pageHeight - 7);
}
