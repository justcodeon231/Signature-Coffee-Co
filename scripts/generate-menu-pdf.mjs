import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const A4_W = 595.28;
const A4_H = 841.89;

const c = {
  linen: rgb(0.973, 0.957, 0.933),      // #F8F4EE
  stone: rgb(0.933, 0.902, 0.855),      // #EEE6DA
  espresso: rgb(0.086, 0.067, 0.055),   // #16110E
  walnut: rgb(0.165, 0.129, 0.106),     // #2A211B
  roast: rgb(0.290, 0.216, 0.157),      // #4A3728
  muted: rgb(0.431, 0.373, 0.329),      // #6E5F54
  sand: rgb(0.831, 0.639, 0.451),       // #D4A373
  cream: rgb(0.953, 0.914, 0.863),      // #F3E9DC
  white: rgb(1, 1, 1),
  spicyBg: rgb(0.75, 0.28, 0.18),
  border: rgb(0.84, 0.79, 0.72),
};

const leftColumn = [
  {
    title: 'COFFEE',
    items: [
      { name: 'Espresso', price: 'R24', desc: 'Concentrated shot of coffee topped with smooth crema.' },
      { name: 'Double Espresso', price: 'R30', desc: 'Strong, concentrated double shot with smooth crema.' },
      { name: 'Macchiato', price: 'R30', desc: 'Bold espresso lightly marked with a spoonful of milk foam.' },
      { name: 'Americano', price: 'R36', desc: 'Espresso topped with hot water for a classic long coffee.' },
      { name: 'Cappuccino', price: 'R42', tag: 'POPULAR', desc: 'Rich espresso, steamed milk, and a thick cap of silky foam.' },
      { name: 'Latte', price: 'R42', desc: 'Espresso with steamed milk and a light layer of foam.' },
      { name: 'Mochaccino', price: 'R42', desc: 'Rich coffee meets chocolate in a smooth, indulgent cup.' },
      { name: 'Flat White', price: 'R48', desc: 'Espresso with velvety steamed milk and fine microfoam.' },
    ],
  },
  {
    title: 'ICED DRINKS',
    items: [
      { name: 'Iced Coffee', price: 'R60', desc: 'Chilled brewed coffee served crisp over ice.' },
      { name: 'Iced Latte', price: 'R60', desc: 'Espresso and cold milk served over ice.' },
      { name: 'Iced White Chocolate', price: 'R48', desc: 'Creamy white chocolate served chilled over ice.' },
      { name: 'Iced Dark Chocolate', price: 'R48', desc: 'Chilled dark chocolate on ice with deep cocoa notes.' },
      { name: 'Milkshake', price: 'R60', desc: 'Thick, creamy, ice-cold milkshake blended smooth.' },
    ],
  },
];

const rightColumn = [
  {
    title: 'PIES & SAVOURY',
    items: [
      { name: 'Lamb Curry Pie', price: 'R48', desc: 'Savoury pie filled with lamb in aromatic curry sauce.' },
      { name: 'Beef, Beer & Bacon', price: 'R48', desc: 'Hearty pie stuffed with beef, beer, and bacon.' },
      { name: 'Cheese, Chicken & Jalapeno', price: 'R48', tag: 'SPICY', desc: 'Savoury pie filled with chicken, cheese, and jalapeno.' },
      { name: 'Cheese Grilled', price: 'R48', desc: 'Savoury flaky pie pastry filled with melted cheese.' },
      { name: 'Sausage Roll', price: 'R48', desc: 'Seasoned sausage meat wrapped in golden pastry.' },
    ],
  },
  {
    title: 'NON-COFFEE & TEA',
    items: [
      { name: 'White Hot Chocolate', price: 'R42', desc: 'Warm, creamy white chocolate blended with hot milk.' },
      { name: 'Dark Hot Chocolate', price: 'R42', desc: 'Intense dark hot chocolate with rich cocoa flavour.' },
      { name: 'Chai', price: 'R42', desc: 'Classic spiced chai drink, warm and satisfying.' },
      { name: '5 Roses Tea', price: 'R48', desc: 'Classic South African Ceylon tea brewed fresh.' },
      { name: 'Rooibos Honey', price: 'R48', desc: 'Caffeine-free rooibos tea with a touch of honey.' },
      { name: 'Green Tea', price: 'R48', desc: 'Pure green tea with a clean, delicate flavour.' },
      { name: 'Mint Tea', price: 'R48', desc: 'Aromatic mint infusion with a clean, cooling finish.' },
    ],
  },
  {
    title: 'DESSERTS',
    items: [
      { name: 'Muffin', price: 'R36', tag: 'POPULAR', desc: 'Freshly baked classic muffin with a moist, tender crumb.' },
      { name: 'Brownies', price: 'R48', desc: 'Classic chocolate brownies, rich and deeply chocolatey.' },
    ],
  },
];

function wrapText(text, font, size, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function generate() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle('Signature Coffee Co — Official Menu');
  pdfDoc.setAuthor('Signature Coffee Co (Made possible by LocalAISystems)');
  pdfDoc.setSubject('Specialty Coffee, Iced Drinks, Gourmet Pies, Tea & Desserts — Berea, East London');

  const page = pdfDoc.addPage([A4_W, A4_H]);

  const serifBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const serifItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const sans = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // 1. Warm Linen Background
  page.drawRectangle({ x: 0, y: 0, width: A4_W, height: A4_H, color: c.linen });

  // Outer Editorial Hairline Frame
  page.drawRectangle({
    x: 16,
    y: 16,
    width: A4_W - 32,
    height: A4_H - 32,
    borderColor: c.sand,
    borderWidth: 0.75,
  });

  // 2. Deep Espresso Header Banner
  const headerH = 128;
  const headerY = A4_H - headerH;
  page.drawRectangle({ x: 0, y: headerY, width: A4_W, height: headerH, color: c.espresso });
  page.drawLine({
    start: { x: 0, y: headerY },
    end: { x: A4_W, y: headerY },
    thickness: 2,
    color: c.sand,
  });

  // Embed Official Circular Logo
  const logoBytes = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'logo.jpg'));
  const logoImg = await pdfDoc.embedJpg(logoBytes);
  const logoRadius = 40;
  const logoCenterX = 76;
  const logoCenterY = headerY + headerH / 2;

  // White Medallion Frame behind Logo
  page.drawCircle({
    x: logoCenterX,
    y: logoCenterY,
    size: logoRadius + 4,
    color: c.white,
    borderColor: c.sand,
    borderWidth: 1.5,
  });

  const drawW = 48;
  const drawH = (logoImg.height / logoImg.width) * drawW;
  page.drawImage(logoImg, {
    x: logoCenterX - drawW / 2,
    y: logoCenterY - drawH / 2,
    width: drawW,
    height: drawH,
  });

  // Header Typography
  const titleX = 136;
  page.drawText('EST. 2025  •  19 PEARCE STREET, BEREA, EAST LONDON', {
    x: titleX,
    y: headerY + 94,
    size: 7.5,
    font: sansBold,
    color: c.sand,
  });

  page.drawText('Signature Coffee Co', {
    x: titleX,
    y: headerY + 58,
    size: 31,
    font: serifBold,
    color: c.white,
  });

  page.drawText('Coffee Textured to Perfection  —  Official Café & Delivery Menu', {
    x: titleX,
    y: headerY + 37,
    size: 10.5,
    font: serifItalic,
    color: c.cream,
  });

  page.drawText('WhatsApp & Call: +27 66 214 4637   •   Order Delivery on Uber Eats', {
    x: titleX,
    y: headerY + 19,
    size: 8,
    font: sans,
    color: rgb(0.78, 0.74, 0.69),
  });

  // 3. Two-Column Editorial Menu Layout
  const marginX = 34;
  const colGap = 26;
  const colW = (A4_W - marginX * 2 - colGap) / 2;
  const startY = headerY - 26;

  // Subtle vertical center divider
  page.drawLine({
    start: { x: A4_W / 2, y: startY + 6 },
    end: { x: A4_W / 2, y: 92 },
    thickness: 0.6,
    color: c.border,
  });

  function drawColumn(sections, colX) {
    let y = startY;

    for (const section of sections) {
      // Section Header Pill / Rule
      page.drawRectangle({
        x: colX,
        y: y - 14,
        width: colW,
        height: 19,
        color: c.stone,
      });
      page.drawRectangle({
        x: colX,
        y: y - 14,
        width: 3,
        height: 19,
        color: c.sand,
      });
      page.drawText(section.title, {
        x: colX + 10,
        y: y - 8,
        size: 9,
        font: sansBold,
        color: c.espresso,
      });

      y -= 28;

      for (const item of section.items) {
        const nameSize = 10;
        const priceSize = 9.5;
        const descSize = 7.4;

        page.drawText(item.name, {
          x: colX,
          y,
          size: nameSize,
          font: serifBold,
          color: c.walnut,
        });

        let nameEndX = colX + serifBold.widthOfTextAtSize(item.name, nameSize) + 5;

        // Optional POPULAR / SPICY badge
        if (item.tag) {
          const badgeFontSize = 5.8;
          const badgeTextW = sansBold.widthOfTextAtSize(item.tag, badgeFontSize);
          const badgeW = badgeTextW + 8;
          page.drawRectangle({
            x: nameEndX,
            y: y - 1.5,
            width: badgeW,
            height: 10.5,
            color: item.tag === 'SPICY' ? c.spicyBg : c.sand,
          });
          page.drawText(item.tag, {
            x: nameEndX + 4,
            y: y + 1.4,
            size: badgeFontSize,
            font: sansBold,
            color: item.tag === 'SPICY' ? c.white : c.espresso,
          });
          nameEndX += badgeW + 6;
        }

        // Right-aligned Price
        const priceW = sansBold.widthOfTextAtSize(item.price, priceSize);
        const priceX = colX + colW - priceW;
        page.drawText(item.price, {
          x: priceX,
          y,
          size: priceSize,
          font: sansBold,
          color: c.roast,
        });

        // Dotted leader line between name/badge and price
        const leaderStart = nameEndX + 2;
        const leaderEnd = priceX - 6;
        if (leaderEnd > leaderStart + 8) {
          page.drawLine({
            start: { x: leaderStart, y: y + 2.5 },
            end: { x: leaderEnd, y: y + 2.5 },
            thickness: 0.5,
            dashArray: [1.5, 2.5],
            color: c.border,
          });
        }

        y -= 10.5;

        // Description
        const lines = wrapText(item.desc, sans, descSize, colW - 6);
        for (const line of lines) {
          page.drawText(line, {
            x: colX,
            y,
            size: descSize,
            font: sans,
            color: c.muted,
          });
          y -= 9.2;
        }

        y -= 5.5;
      }

      y -= 8;
    }
  }

  drawColumn(leftColumn, marginX);
  drawColumn(rightColumn, marginX + colW + colGap);

  // 4. Deep Espresso Branded Footer Banner
  const footerH = 74;
  page.drawRectangle({ x: 0, y: 0, width: A4_W, height: footerH, color: c.espresso });
  page.drawLine({
    start: { x: 0, y: footerH },
    end: { x: A4_W, y: footerH },
    thickness: 1.5,
    color: c.sand,
  });

  const hoursLine =
    'TRADING HOURS:   Mon – Fri 07:00 – 17:00   •   Sat 07:30 – 12:00   •   Sun Closed   •   Festive Break: 20 Dec – 4 Jan';
  const hoursW = sansBold.widthOfTextAtSize(hoursLine, 7.2);
  page.drawText(hoursLine, {
    x: (A4_W - hoursW) / 2,
    y: 52,
    size: 7.2,
    font: sansBold,
    color: c.cream,
  });

  const mobileLine =
    'Book our Mobile Espresso Bar for events across East London  •  WhatsApp +27 66 214 4637  •  19 Pearce St, Berea';
  const mobileW = sans.widthOfTextAtSize(mobileLine, 7.4);
  page.drawText(mobileLine, {
    x: (A4_W - mobileW) / 2,
    y: 36,
    size: 7.4,
    font: sans,
    color: rgb(0.75, 0.71, 0.66),
  });

  // Subtle gold divider inside footer
  page.drawLine({
    start: { x: A4_W / 2 - 90, y: 25 },
    end: { x: A4_W / 2 + 90, y: 25 },
    thickness: 0.5,
    color: rgb(0.42, 0.33, 0.25),
  });

  // Attribution Credit: Made possible by LocalAISystems
  const credit = 'Made possible by LocalAISystems';
  const creditW = sansBold.widthOfTextAtSize(credit, 8.2);
  page.drawText(credit, {
    x: (A4_W - creditW) / 2,
    y: 11,
    size: 8.2,
    font: sansBold,
    color: c.sand,
  });

  const pdfBytes = await pdfDoc.save();
  const outPath = path.join(process.cwd(), 'public', 'Signature-Coffee-Co-Menu.pdf');
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated branded Menu PDF: ${outPath} (${pdfBytes.length} bytes)`);
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
