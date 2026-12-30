import { toJpeg, toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import PptxGenJS from 'pptxgenjs';
import {
  BRAND,
  ContactInfo,
  MONTHLY_PNL,
  RETAIL_PRODUCTS,
  CUSTOMER_SEGMENTS,
  CUSTOMER_NEW_VS_RETURNING,
  REVENUE_CHANNELS,
  EXPENSE_BREAKDOWN,
  SLIDE_META,
} from '../data/portfolioData';

const triggerDownload = (dataUrl: string, filename: string) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Wait briefly so fonts and images inside the export slide container finish painting.
 */
const waitFrames = async (ms = 120) => {
  await new Promise((res) => setTimeout(res, ms));
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
};

/**
 * Export complete 18-page 16:9 corporate PDF portfolio.
 */
export async function exportPortfolioPdf(
  container: HTMLElement,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const slides = Array.from(container.querySelectorAll<HTMLElement>('.slide-frame'));
  if (!slides.length) {
    throw new Error('No portfolio slides found to export.');
  }

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1280, 720],
    hotfixes: ['px_scaling'],
    compress: true,
  });

  await waitFrames(250);

  for (let i = 0; i < slides.length; i++) {
    onProgress?.(i + 1, slides.length);
    const node = slides[i];
    const dataUrl = await toJpeg(node, {
      quality: 0.92,
      pixelRatio: 1.6,
      width: 1280,
      height: 720,
      backgroundColor: '#FFFFFF',
      cacheBust: true,
      style: {
        transform: 'none',
        margin: '0',
      },
    });
    if (i > 0) {
      pdf.addPage([1280, 720], 'landscape');
    }
    pdf.addImage(dataUrl, 'JPEG', 0, 0, 1280, 720, undefined, 'FAST');
  }

  pdf.save('Satish-Digital-Services-18-Page-Portfolio.pdf');
}

/**
 * Export an individual slide or graphic design card as high-res PNG.
 */
export async function exportElementPng(
  element: HTMLElement,
  filename: string,
  pixelRatio = 2
): Promise<void> {
  await waitFrames(120);
  const dataUrl = await toPng(element, {
    pixelRatio,
    cacheBust: true,
    style: {
      transform: 'none',
    },
  });
  triggerDownload(dataUrl, filename);
}

/**
 * Render Brand Logo Mark / Lockup directly to a crisp high-DPI PNG.
 */
export async function downloadBrandLogoPng(
  variant: 'color' | 'navy' | 'light' | 'lockup-light' | 'lockup-dark'
): Promise<void> {
  const isLockup = variant.startsWith('lockup');
  const width = isLockup ? 1600 : 1024;
  const height = isLockup ? 420 : 1024;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (variant === 'lockup-dark') {
    ctx.fillStyle = '#101D38';
    ctx.fillRect(0, 0, width, height);
  } else if (variant === 'lockup-light') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
  }

  const iconVariant =
    variant === 'light' || variant === 'lockup-dark'
      ? 'light'
      : variant === 'navy'
      ? 'navy'
      : 'color';

  const frameFill = iconVariant === 'light' ? '#FFFFFF' : '#101D38';
  const primaryBar = iconVariant === 'light' ? '#101D38' : '#FFFFFF';
  const accentBar = iconVariant === 'light' ? '#2563EB' : '#2563EB';
  const sparkBar = '#60A5FA';

  const svgStr = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="64" height="64" rx="14" fill="${frameFill}"/>
    <rect x="4" y="4" width="56" height="56" rx="10" stroke="${
      iconVariant === 'light' ? 'rgba(16,29,56,0.14)' : 'rgba(96,165,250,0.25)'
    }" stroke-width="1"/>
    <rect x="14" y="34" width="7" height="16" rx="2" fill="${sparkBar}"/>
    <rect x="24" y="25" width="7" height="25" rx="2" fill="${accentBar}"/>
    <path d="M34 14H40C47.1797 14 53 19.8203 53 27V37C53 44.1797 47.1797 50 40 50H34V14ZM40 21V43C43.866 43 46.5 40.3137 46.5 37V27C46.5 23.6863 43.866 21 40 21Z" fill="${primaryBar}"/>
    <polygon points="14,29 21,21 21,29" fill="${primaryBar}" opacity="0.9"/>
  </svg>`;

  const img = new Image();
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  await new Promise<void>((resolve, reject) => {
    img.onload = () => {
      if (isLockup) {
        const iconSize = 220;
        ctx.drawImage(img, 110, (height - iconSize) / 2, iconSize, iconSize);
        ctx.textBaseline = 'middle';
        ctx.fillStyle = variant === 'lockup-dark' ? '#FFFFFF' : '#101D38';
        ctx.font = 'bold 74px Montserrat, Arial, sans-serif';
        ctx.fillText('SATISH DIGITAL SERVICES', 380, height / 2 - 22);
        ctx.fillStyle = variant === 'lockup-dark' ? '#93C5FD' : '#2563EB';
        ctx.font = '600 30px Poppins, Arial, sans-serif';
        ctx.fillText('DATA ANALYTICS  ·  GRAPHIC DESIGN', 384, height / 2 + 48);
      } else {
        ctx.drawImage(img, 0, 0, width, height);
      }
      URL.revokeObjectURL(url);
      resolve();
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });

  triggerDownload(canvas.toDataURL('image/png'), `satish-digital-logo-${variant}.png`);
}

/**
 * Generate a genuinely editable 18-slide PowerPoint (.pptx) presentation
 * matching the Satish Digital Services corporate design system.
 */
export async function exportPortfolioPptx(contact: ContactInfo): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = BRAND.owner;
  pptx.company = BRAND.name;
  pptx.title = 'Satish Digital Services — Business Portfolio';

  const NAVY = '101D38';
  const ROYAL = '2563EB';
  const SKY = '60A5FA';
  const LIGHT = 'F3F6FA';
  const INK = '202938';
  const MUTED = '556275';
  const BORDER = 'DDE4EE';

  const addHeaderFooter = (slide: PptxGenJS.Slide, pageNum: number, section: string, dark = false) => {
    const textCol = dark ? 'FFFFFF' : NAVY;
    const subCol = dark ? '93A5C0' : MUTED;
    if (!dark) {
      slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: ROYAL } });
    }
    slide.addText('SATISH DIGITAL SERVICES', {
      x: 0.55,
      y: 0.16,
      w: 4.5,
      h: 0.25,
      fontSize: 8.5,
      bold: true,
      color: textCol,
      fontFace: 'Arial',
    });
    slide.addText(section, {
      x: 5.5,
      y: 0.16,
      w: 3.95,
      h: 0.25,
      fontSize: 8.5,
      color: subCol,
      align: 'right',
      fontFace: 'Arial',
    });
    slide.addShape(pptx.ShapeType.line, {
      x: 0.55,
      y: 0.44,
      w: 8.9,
      h: 0,
      line: { color: dark ? '334155' : BORDER, width: 0.75 },
    });
    slide.addShape(pptx.ShapeType.line, {
      x: 0.55,
      y: 5.18,
      w: 8.9,
      h: 0,
      line: { color: dark ? '334155' : BORDER, width: 0.75 },
    });
    slide.addText('Business Portfolio · Data Analytics & Graphic Design', {
      x: 0.55,
      y: 5.25,
      w: 6.0,
      h: 0.22,
      fontSize: 8,
      color: subCol,
      fontFace: 'Arial',
    });
    slide.addText(`${String(pageNum).padStart(2, '0')} / 18`, {
      x: 8.2,
      y: 5.25,
      w: 1.25,
      h: 0.22,
      fontSize: 8.5,
      bold: true,
      color: textCol,
      align: 'right',
      fontFace: 'Arial',
    });
  };

  const addSlideTitle = (slide: PptxGenJS.Slide, kicker: string, title: string, subtitle?: string) => {
    slide.addText(kicker.toUpperCase(), {
      x: 0.55,
      y: 0.56,
      w: 8.5,
      h: 0.22,
      fontSize: 8.5,
      bold: true,
      color: ROYAL,
      fontFace: 'Arial',
    });
    slide.addText(title, {
      x: 0.55,
      y: 0.76,
      w: 8.9,
      h: 0.42,
      fontSize: 22,
      bold: true,
      color: NAVY,
      fontFace: 'Arial',
    });
    if (subtitle) {
      slide.addText(subtitle, {
        x: 0.55,
        y: 1.18,
        w: 8.6,
        h: 0.34,
        fontSize: 10,
        color: MUTED,
        fontFace: 'Arial',
      });
    }
  };

  // SLIDE 1: Cover
  {
    const s = pptx.addSlide();
    s.background = { color: NAVY };
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: ROYAL } });
    s.addShape(pptx.ShapeType.rect, { x: 7.4, y: 0.9, w: 2.1, h: 3.6, fill: { color: '162749' }, line: { color: SKY, width: 0.5 } });
    s.addShape(pptx.ShapeType.rect, { x: 7.8, y: 2.8, w: 0.28, h: 1.3, fill: { color: SKY } });
    s.addShape(pptx.ShapeType.rect, { x: 8.22, y: 2.2, w: 0.28, h: 1.9, fill: { color: ROYAL } });
    s.addShape(pptx.ShapeType.rect, { x: 8.64, y: 1.5, w: 0.28, h: 2.6, fill: { color: 'FFFFFF' } });
    s.addText('DATA ANALYTICS  ·  GRAPHIC DESIGN', {
      x: 0.7, y: 1.45, w: 6.2, h: 0.3, fontSize: 10, bold: true, color: SKY,
    });
    s.addText('SATISH DIGITAL\nSERVICES', {
      x: 0.7, y: 1.85, w: 6.4, h: 1.5, fontSize: 38, bold: true, color: 'FFFFFF', lineSpacingMultiple: 1.05,
    });
    s.addShape(pptx.ShapeType.rect, { x: 0.7, y: 3.45, w: 1.2, h: 0.05, fill: { color: ROYAL } });
    s.addText(BRAND.tagline, {
      x: 0.7, y: 3.68, w: 6.0, h: 0.45, fontSize: 14, color: 'E2E8F0',
    });
    s.addText(`Brand Owner: ${BRAND.owner}   |   Business Portfolio 2026`, {
      x: 0.7, y: 4.82, w: 6.5, h: 0.3, fontSize: 10, color: '93C5FD',
    });
  }

  // SLIDE 2: About
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 2, 'About Us');
    addSlideTitle(s, '02 · Brand Overview', 'About Satish Digital Services', 'Emerging digital service brand focused on Data Analytics and Creative Graphic Design.');
    s.addText(
      'Satish Digital Services helps businesses organize their information, understand their performance, and build a stronger visual identity.\n\nOur work combines analytical thinking, creativity, and modern digital tools to deliver practical business solutions.',
      { x: 0.55, y: 1.72, w: 4.4, h: 1.8, fontSize: 11.5, color: INK, lineSpacingMultiple: 1.3 }
    );
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 3.65, w: 4.4, h: 1.2, fill: { color: LIGHT }, line: { color: BORDER, width: 1 } });
    s.addText('BRAND MISSION', { x: 0.75, y: 3.82, w: 3.8, h: 0.22, fontSize: 8.5, bold: true, color: ROYAL });
    s.addText(`"${BRAND.mission}"`, { x: 0.75, y: 4.05, w: 3.95, h: 0.65, fontSize: 10, bold: true, color: NAVY });
    const areas = ['Data Analysis', 'Business Reporting', 'Sales Dashboard', 'Customer Insights', 'Social Media Design', 'Business Promotion', 'Digital Content Creation'];
    areas.forEach((a, i) => {
      const y = 1.72 + i * 0.44;
      s.addShape(pptx.ShapeType.rect, { x: 5.35, y, w: 4.1, h: 0.36, fill: { color: LIGHT }, line: { color: BORDER, width: 0.5 } });
      s.addText(`${String(i + 1).padStart(2, '0')}.  ${a}`, { x: 5.55, y: y + 0.05, w: 3.7, h: 0.26, fontSize: 10.5, bold: true, color: NAVY });
    });
  }

  // SLIDE 3: Services
  {
    const s = pptx.addSlide();
    s.background = { color: LIGHT };
    addHeaderFooter(s, 3, 'Our Services');
    addSlideTitle(s, '03 · Service Catalog', 'What We Do', 'Two core digital service categories for growing businesses, startups, and local brands.');
    const analytics = ['Excel Data Analysis', 'Google Sheets Reporting', 'Data Cleaning', 'Sales Analysis', 'Customer Analysis', 'Business Performance Reports', 'Data Visualization', 'Dashboard Development'];
    const design = ['Instagram Post Design', 'Social Media Creatives', 'Business Advertisement Posters', 'YouTube Thumbnails', 'Product Catalogue Design', 'Restaurant Menu Design', 'Promotional Banners', 'Business Branding'];
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.65, w: 4.3, h: 3.3, fill: { color: 'FFFFFF' }, line: { color: BORDER, width: 1 } });
    s.addText('SECTION A · DATA ANALYTICS', { x: 0.8, y: 1.85, w: 3.8, h: 0.3, fontSize: 11, bold: true, color: NAVY });
    s.addText(analytics.map((i) => `• ${i}`).join('\n'), { x: 0.8, y: 2.25, w: 3.8, h: 2.5, fontSize: 11, color: INK, lineSpacingMultiple: 1.35 });

    s.addShape(pptx.ShapeType.roundRect, { x: 5.15, y: 1.65, w: 4.3, h: 3.3, fill: { color: 'FFFFFF' }, line: { color: BORDER, width: 1 } });
    s.addText('SECTION B · GRAPHIC DESIGN', { x: 5.4, y: 1.85, w: 3.8, h: 0.3, fontSize: 11, bold: true, color: ROYAL });
    s.addText(design.map((i) => `• ${i}`).join('\n'), { x: 5.4, y: 2.25, w: 3.8, h: 2.5, fontSize: 11, color: INK, lineSpacingMultiple: 1.35 });
  }

  // SLIDE 4: Brand Identity
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 4, 'Brand Identity');
    addSlideTitle(s, '04 · Visual Guidelines', 'Our Brand Identity', 'Color palette, typography hierarchy, and monogram usage system.');
    const swatches = [
      { label: 'Navy Blue', hex: NAVY },
      { label: 'Royal Blue', hex: ROYAL },
      { label: 'Sky Blue', hex: SKY },
      { label: 'Light Slate', hex: LIGHT },
      { label: 'Dark Charcoal', hex: INK },
    ];
    swatches.forEach((sw, i) => {
      const x = 0.55 + i * 1.8;
      s.addShape(pptx.ShapeType.rect, { x, y: 1.75, w: 1.65, h: 1.15, fill: { color: sw.hex }, line: { color: BORDER, width: 0.75 } });
      s.addText(`${sw.label}\n#${sw.hex}`, { x, y: 2.98, w: 1.65, h: 0.45, fontSize: 9.5, bold: true, color: NAVY });
    });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 3.7, w: 8.9, h: 1.15, fill: { color: LIGHT }, line: { color: BORDER, width: 1 } });
    s.addText('TYPOGRAPHY SYSTEM\nHeadings: Montserrat Bold    ·    Subheadings: Poppins SemiBold    ·    Body: Poppins Regular\nLogo Concept: Geometric "SD" monogram fusing rising analytics bars with precision graphic framing.', {
      x: 0.8, y: 3.88, w: 8.4, h: 0.82, fontSize: 11, color: INK, lineSpacingMultiple: 1.4,
    });
  }

  // SLIDE 5: Analytics Capabilities
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 5, 'Data Analytics Capabilities');
    addSlideTitle(s, '05 · Technical Toolkit', 'Data Analytics Capabilities', 'Transparent split between demonstrated working areas and skills currently in active learning.');
    s.addText('DEMONSTRATED WORKING AREAS\n• Microsoft Excel\n• Google Sheets\n• Data Cleaning\n• Data Visualization\n• Business Reporting\n• Dashboard Development', {
      x: 0.55, y: 1.75, w: 4.3, h: 3.0, fontSize: 12, color: INK, lineSpacingMultiple: 1.55,
    });
    s.addShape(pptx.ShapeType.roundRect, { x: 5.15, y: 1.75, w: 4.3, h: 2.8, fill: { color: LIGHT }, line: { color: BORDER, width: 1 } });
    s.addText('CURRENTLY LEARNING\n• Python — Foundational scripting & automation\n• Pandas — Sample DataFrame analysis\n• SQL — SELECT, WHERE, GROUP BY & JOIN basics', {
      x: 5.4, y: 2.0, w: 3.8, h: 2.2, fontSize: 11.5, color: NAVY, lineSpacingMultiple: 1.6,
    });
  }

  // SLIDE 6: Design Capabilities
  {
    const s = pptx.addSlide();
    s.background = { color: LIGHT };
    addHeaderFooter(s, 6, 'Creative Design Capabilities');
    addSlideTitle(s, '06 · Creative Toolkit', 'Creative Design Capabilities', 'Commercial graphic formats built for clarity, brand consistency, and conversion.');
    const caps = ['Social Media Post Design', 'Instagram Carousel Design', 'Advertisement Design', 'Promotional Graphics', 'YouTube Thumbnail Design', 'Product Catalogue Design', 'Restaurant Menu Design', 'Typography & Colour Composition'];
    caps.forEach((c, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.55 + col * 4.55, y: 1.75 + row * 0.78, w: 4.35, h: 0.62, fill: { color: 'FFFFFF' }, line: { color: BORDER, width: 0.75 },
      });
      s.addText(`${String(i + 1).padStart(2, '0')}.  ${c}`, {
        x: 0.8 + col * 4.55, y: 1.92 + row * 0.78, w: 3.9, h: 0.3, fontSize: 11.5, bold: true, color: NAVY,
      });
    });
  }

  // SLIDE 7: Retail Sales Dashboard (with native editable PPTX chart!)
  {
    const s = pptx.addSlide();
    s.background = { color: LIGHT };
    addHeaderFooter(s, 7, 'Project 01 · Retail Sales Analytics');
    addSlideTitle(s, '07 · Demonstration Project 01 (Fictional Sample Data)', 'Retail Sales Analysis Dashboard', 'Total Revenue: ₹59.62 L  ·  Units Sold: 3,800  ·  Top Revenue: Smart Watches (₹16.80 L)');
    s.addChart(
      pptx.ChartType.bar,
      [{
        name: 'Revenue (₹ Lakhs)',
        labels: RETAIL_PRODUCTS.map((p) => p.short),
        values: RETAIL_PRODUCTS.map((p) => +(p.revenue / 100000).toFixed(2)),
      }],
      {
        x: 0.55, y: 1.7, w: 5.5, h: 3.05,
        chartColors: [ROYAL],
        showTitle: true,
        title: 'Product-wise Revenue (₹ Lakhs)',
        titleFontSize: 11,
        barDir: 'col',
        showValue: true,
        dataLabelPosition: 'outEnd',
        dataLabelFontSize: 9,
      }
    );
    s.addTable(
      [
        [{ text: 'Product', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: 'Units', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: 'Share', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }],
        ...RETAIL_PRODUCTS.map((p) => [{ text: p.short }, { text: String(p.units) }, { text: `${p.share}%` }]),
      ],
      { x: 6.25, y: 1.7, w: 3.2, h: 2.7, fontSize: 9.5, border: { pt: 0.5, color: BORDER } }
    );
    s.addText('Methodology: 1. Collection → 2. Cleaning → 3. Organization → 4. Analysis → 5. Visualization → 6. Insights', {
      x: 0.55, y: 4.82, w: 8.9, h: 0.28, fontSize: 9.5, bold: true, color: NAVY,
    });
  }

  // SLIDE 8: Customer Analytics
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 8, 'Project 02 · Customer Analytics');
    addSlideTitle(s, '08 · Demonstration Project 02 (Fictional Sample Cohort: n = 1,200)', 'Customer Behaviour Analysis', 'Returning: 62.0% (744)  ·  New Buyers: 38.0% (456)');
    s.addChart(
      pptx.ChartType.doughnut,
      [{
        name: 'Customers',
        labels: CUSTOMER_NEW_VS_RETURNING.map((c) => c.name),
        values: CUSTOMER_NEW_VS_RETURNING.map((c) => c.value),
      }],
      { x: 0.55, y: 1.7, w: 4.0, h: 3.0, chartColors: [NAVY, SKY], showLegend: true, legendPos: 'b', title: 'New vs Returning', showTitle: true, titleFontSize: 11 }
    );
    s.addTable(
      [
        [{ text: 'Segment', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: 'Count', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: 'Avg Orders/Yr', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }],
        ...CUSTOMER_SEGMENTS.map((seg) => [{ text: seg.segment }, { text: `${seg.count} (${seg.pct}%)` }, { text: String(seg.avgOrders) }]),
      ],
      { x: 4.85, y: 1.78, w: 4.6, h: 2.3, fontSize: 10.5, border: { pt: 0.5, color: BORDER } }
    );
    s.addText('Insight: Focusing reactivation offers on the 168 idle accounts (14%) and moving one-time buyers to 2–3 orders creates compounding repeat revenue.', {
      x: 4.85, y: 4.25, w: 4.6, h: 0.7, fontSize: 10, color: MUTED,
    });
  }

  // SLIDE 9: Business Performance
  {
    const s = pptx.addSlide();
    s.background = { color: LIGHT };
    addHeaderFooter(s, 9, 'Project 03 · Business Performance Report');
    addSlideTitle(s, '09 · Demonstration Project 03 (Illustrative Sample Figures)', 'Business Performance Analysis', 'Annual Revenue: ₹56.00 L  ·  Expenses: ₹36.70 L  ·  Est. Profit: ₹19.30 L (34.5% Margin)');
    s.addChart(
      pptx.ChartType.bar,
      [
        { name: 'Revenue (₹k)', labels: MONTHLY_PNL.map((m) => m.month), values: MONTHLY_PNL.map((m) => m.revenue) },
        { name: 'Expenses (₹k)', labels: MONTHLY_PNL.map((m) => m.month), values: MONTHLY_PNL.map((m) => m.expenses) },
      ],
      { x: 0.55, y: 1.65, w: 5.7, h: 3.1, chartColors: [NAVY, SKY], showLegend: true, legendPos: 'b' }
    );
    s.addTable(
      [
        [{ text: 'Channel', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: '₹ Lakhs', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }, { text: 'Share', options: { bold: true, fill: { color: NAVY }, color: 'FFFFFF' } }],
        ...REVENUE_CHANNELS.map((c) => [{ text: c.channel }, { text: c.amountL.toFixed(2) }, { text: `${c.share}%` }]),
      ],
      { x: 6.45, y: 1.68, w: 3.0, h: 1.55, fontSize: 9, border: { pt: 0.5, color: BORDER } }
    );
    s.addTable(
      [
        [{ text: 'Expense', options: { bold: true, fill: { color: ROYAL }, color: 'FFFFFF' } }, { text: '₹ Lakhs', options: { bold: true, fill: { color: ROYAL }, color: 'FFFFFF' } }, { text: 'Share', options: { bold: true, fill: { color: ROYAL }, color: 'FFFFFF' } }],
        ...EXPENSE_BREAKDOWN.map((c) => [{ text: c.category }, { text: c.amountL.toFixed(2) }, { text: `${c.share}%` }]),
      ],
      { x: 6.45, y: 3.38, w: 3.0, h: 1.45, fontSize: 9, border: { pt: 0.5, color: BORDER } }
    );
  }

  // SLIDES 10–14: Design Showcases & Infographics
  const showcaseSlides = [
    { num: 10, title: 'Restaurant & Food Branding', items: ['Chef’s Saffron Platter Poster (₹499)', 'Smash & Sip Lunch Combo (20% OFF)', 'Evening Bistro Menu Card Layout', 'Festive Family Feast Offer Post'] },
    { num: 11, title: 'Fashion & Retail Designs', items: ['Navy Linen Collection Lookbook Cover', 'End-of-Season 40% OFF Retail Poster', 'Weekend Wardrobe Refresh Announcement', 'Festive Style Savings Campaign (FESTIVE500)'] },
    { num: 12, title: 'Fitness & Gym Promotions', items: ['Train Consistent Membership Poster', 'Monthly / Quarterly / Annual Pricing Card', 'Saturday Mobility & Core Camp Event Poster', 'Bold Dark-Theme Gym Social Templates'] },
    { num: 13, title: 'Social Media Creative Collection', items: ['Instagram 1:1 Educational Analytics Post', 'Vertical 9:16 Combo Offer Story', 'New Store Opening Announcement Card', 'Festival Greeting & Horizontal Promo Banners'] },
    { num: 14, title: 'Data Meets Design — Infographics', items: ['Annual Retail Snapshot (₹56.00 L Rev · 34.5% Margin)', 'Repeat Buyer Visual (62% Returning Buyers)', 'Top Product Units Breakdown', 'Monthly Profit Trajectory (Jan ₹95k → Nov ₹235k)'] },
  ];

  showcaseSlides.forEach((sc) => {
    const s = pptx.addSlide();
    s.background = { color: sc.num === 12 ? NAVY : 'FFFFFF' };
    addHeaderFooter(s, sc.num, sc.title, sc.num === 12);
    s.addText(`${String(sc.num).padStart(2, '0')} · ${sc.num === 14 ? 'ANALYTICS + DESIGN' : 'SAMPLE CONCEPT DESIGNS'}`, {
      x: 0.55, y: 0.56, w: 8.5, h: 0.22, fontSize: 8.5, bold: true, color: sc.num === 12 ? SKY : ROYAL,
    });
    s.addText(sc.title, {
      x: 0.55, y: 0.78, w: 8.9, h: 0.44, fontSize: 23, bold: true, color: sc.num === 12 ? 'FFFFFF' : NAVY,
    });
    sc.items.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.55 + col * 4.55,
        y: 1.68 + row * 1.62,
        w: 4.35,
        h: 1.38,
        fill: { color: sc.num === 12 ? '162749' : LIGHT },
        line: { color: sc.num === 12 ? '334155' : BORDER, width: 1 },
      });
      s.addText(`Concept ${String(idx + 1).padStart(2, '0')}`, {
        x: 0.8 + col * 4.55, y: 1.9 + row * 1.62, w: 3.8, h: 0.22, fontSize: 9, bold: true, color: sc.num === 12 ? SKY : ROYAL,
      });
      s.addText(item, {
        x: 0.8 + col * 4.55, y: 2.18 + row * 1.62, w: 3.8, h: 0.65, fontSize: 13.5, bold: true, color: sc.num === 12 ? 'FFFFFF' : NAVY,
      });
    });
  });

  // SLIDE 15: Case Studies
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 15, 'Project Case Studies');
    addSlideTitle(s, '15 · Sample Case Studies (Not Completed Client Engagements)', 'Our Project Approach', 'Three structured blueprints covering objective, tools, process, deliverable, and business value.');
    const cs = [
      { t: '01. Retail Sales Analysis', b: 'Objective: Rank SKUs by revenue vs volume.\nTools: Excel, Pivot Tables, Charts.\nDeliverable: 1-page Sales Dashboard PDF.\nValue: Smarter restocking & Q4 readiness.' },
      { t: '02. Restaurant Promo Design', b: 'Objective: Upgrade combo offers & menus.\nTools: Layout, Typography, Color Systems.\nDeliverable: Menu Card + 2 Posters + Story.\nValue: Stronger visual polish & offer clarity.' },
      { t: '03. Business Perf. Reporting', b: 'Objective: Clarify monthly P&L margins.\nTools: Google Sheets, Excel, PDF Report.\nDeliverable: Monthly Executive PDF.\nValue: Visibility into COGS & profit trends.' },
    ];
    cs.forEach((c, i) => {
      const x = 0.55 + i * 3.05;
      s.addShape(pptx.ShapeType.roundRect, { x, y: 1.72, w: 2.85, h: 3.1, fill: { color: LIGHT }, line: { color: BORDER, width: 1 } });
      s.addText(c.t, { x: x + 0.18, y: 1.92, w: 2.5, h: 0.5, fontSize: 12.5, bold: true, color: NAVY });
      s.addText(c.b, { x: x + 0.18, y: 2.5, w: 2.5, h: 2.1, fontSize: 10.5, color: INK, lineSpacingMultiple: 1.45 });
    });
  }

  // SLIDE 16: Work Process
  {
    const s = pptx.addSlide();
    s.background = { color: LIGHT };
    addHeaderFooter(s, 16, 'How We Work');
    addSlideTitle(s, '16 · Delivery Workflow', 'Our Six-Step Work Process', 'Transparent steps from initial discovery through final file delivery.');
    const steps = ['Understand Requirements', 'Collect Information', 'Plan the Project', 'Design or Analyze Data', 'Review and Improve', 'Deliver Final Work'];
    steps.forEach((st, i) => {
      const x = 0.55 + i * 1.5;
      s.addShape(pptx.ShapeType.roundRect, { x, y: 2.05, w: 1.38, h: 2.1, fill: { color: i === 5 ? ROYAL : 'FFFFFF' }, line: { color: BORDER, width: 0.75 } });
      s.addText(String(i + 1).padStart(2, '0'), { x: x + 0.12, y: 2.22, w: 1.14, h: 0.35, fontSize: 18, bold: true, color: i === 5 ? 'FFFFFF' : ROYAL });
      s.addText(st, { x: x + 0.12, y: 2.65, w: 1.14, h: 1.1, fontSize: 11, bold: true, color: i === 5 ? 'FFFFFF' : NAVY });
    });
  }

  // SLIDE 17: Contact Us
  {
    const s = pptx.addSlide();
    addHeaderFooter(s, 17, 'Contact Us');
    addSlideTitle(s, '17 · Start a Conversation', "Let's Work Together", '"Have a Project in Mind? Let\'s Discuss How We Can Help Your Business."');
    s.addText(`SATISH DIGITAL SERVICES\nData Analytics | Graphic Design\nBrand Owner: ${BRAND.owner}`, {
      x: 0.55, y: 1.9, w: 4.1, h: 1.4, fontSize: 14, bold: true, color: NAVY, lineSpacingMultiple: 1.4,
    });
    const rows = [
      ['Email', contact.email],
      ['Instagram', contact.instagram],
      ['WhatsApp / Contact', contact.whatsapp],
      ['Portfolio Link', contact.portfolio],
      ['Location', contact.location],
    ];
    s.addTable(
      rows.map(([k, v]) => [
        { text: k, options: { bold: true, color: ROYAL, fill: { color: LIGHT } } },
        { text: v, options: { bold: true, color: NAVY, fill: { color: 'FFFFFF' } } },
      ]),
      { x: 4.8, y: 1.85, w: 4.65, h: 2.6, fontSize: 11.5, border: { pt: 0.75, color: BORDER } }
    );
  }

  // SLIDE 18: Thank You
  {
    const s = pptx.addSlide();
    s.background = { color: NAVY };
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 5.54, w: 10, h: 0.08, fill: { color: ROYAL } });
    s.addText('Thank You for Exploring Our Work.', {
      x: 0.8, y: 1.95, w: 8.4, h: 0.9, fontSize: 34, bold: true, color: 'FFFFFF',
    });
    s.addText(`"${BRAND.tagline}"`, {
      x: 0.8, y: 2.95, w: 8.0, h: 0.5, fontSize: 16, color: SKY,
    });
    s.addText(`${BRAND.name}  ·  ${BRAND.owner}  ·  ${contact.email}  ·  ${contact.instagram}`, {
      x: 0.8, y: 4.65, w: 8.4, h: 0.35, fontSize: 10.5, color: 'CBD5E1',
    });
  }

  const totalSlides = SLIDE_META.length;
  console.debug(`Exported ${totalSlides} editable PPTX slides.`);
  await pptx.writeFile({ fileName: 'Satish-Digital-Services-18-Slide-Portfolio.pptx' });
}
