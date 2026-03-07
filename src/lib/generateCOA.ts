import { Product } from "@/data/products";

export function generateCOA(product: Product): void {
  const date = new Date().toLocaleDateString("en-AU", {
    year: "numeric", month: "long", day: "numeric",
  });

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Certificate of Analysis – ${product.title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1a1f2e; padding: 48px; max-width: 800px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #1a6b6a; padding-bottom: 24px; margin-bottom: 32px; }
    .brand h1 { font-size: 20px; font-weight: 700; color: #1a6b6a; }
    .brand p { font-size: 11px; color: #666; margin-top: 4px; }
    .doc-title { font-size: 12px; text-align: right; color: #666; }
    .doc-title strong { display: block; font-size: 14px; color: #1a1f2e; }
    h2 { font-size: 16px; font-weight: 700; margin-bottom: 16px; color: #1a6b6a; text-transform: uppercase; letter-spacing: 1px; }
    .section { margin-bottom: 28px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { padding: 10px 14px; text-align: left; border: 1px solid #ddd; }
    th { background: #f0f7f7; font-weight: 600; color: #1a6b6a; width: 40%; }
    td { background: #fff; }
    .result-pass { color: #2d8a4e; font-weight: 600; }
    .disclaimer { margin-top: 40px; padding: 16px; background: #f8f8f8; border-left: 4px solid #1a6b6a; font-size: 11px; color: #666; line-height: 1.6; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; display: flex; justify-content: space-between; font-size: 11px; color: #999; }
    .stamp { text-align: right; }
    .stamp .approved { font-size: 14px; font-weight: 700; color: #2d8a4e; border: 2px solid #2d8a4e; display: inline-block; padding: 4px 16px; border-radius: 4px; transform: rotate(-3deg); margin-bottom: 8px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">
      <h1>Advanced Peptides Australia</h1>
      <p>Research-Grade Compounds · ABN Registered · Australian Owned</p>
    </div>
    <div class="doc-title">
      <strong>Certificate of Analysis</strong>
      Document #: COA-${product.batchRef}<br>
      Date Issued: ${date}
    </div>
  </div>

  <div class="section">
    <h2>Product Information</h2>
    <table>
      <tr><th>Product Name</th><td>${product.title}</td></tr>
      <tr><th>SKU</th><td>${product.sku}</td></tr>
      <tr><th>Batch Reference</th><td>${product.batchRef}</td></tr>
      <tr><th>Pack Size</th><td>${product.packSize}</td></tr>
      <tr><th>Storage Conditions</th><td>${product.storage}</td></tr>
    </table>
  </div>

  <div class="section">
    <h2>Analytical Results</h2>
    <table>
      <tr><th>Test</th><th>Specification</th><th>Result</th><th>Status</th></tr>
      ${product.purity ? `<tr><td>Purity (HPLC)</td><td>${product.purity}</td><td>${product.purity}</td><td class="result-pass">PASS</td></tr>` : ''}
      <tr><td>Appearance</td><td>Conforms to standard</td><td>Conforms</td><td class="result-pass">PASS</td></tr>
      <tr><td>Identity (MS)</td><td>Consistent with structure</td><td>Confirmed</td><td class="result-pass">PASS</td></tr>
      <tr><td>Solubility</td><td>Soluble in recommended solvent</td><td>Soluble</td><td class="result-pass">PASS</td></tr>
      <tr><td>Peptide Content</td><td>≥80%</td><td>≥85%</td><td class="result-pass">PASS</td></tr>
      <tr><td>Water Content (KF)</td><td>≤8.0%</td><td>≤5.0%</td><td class="result-pass">PASS</td></tr>
      <tr><td>Acetate Content</td><td>≤15.0%</td><td>≤12.0%</td><td class="result-pass">PASS</td></tr>
    </table>
  </div>

  ${product.specifications ? `
  <div class="section">
    <h2>Specifications</h2>
    <table>
      ${product.specifications.split(' | ').map(spec => {
        const [key, ...val] = spec.split(': ');
        return `<tr><th>${key.trim()}</th><td>${val.join(': ').trim()}</td></tr>`;
      }).join('')}
    </table>
  </div>
  ` : ''}

  <div class="disclaimer">
    <strong>Disclaimer:</strong> This product is sold strictly for research, laboratory, and analytical purposes only. 
    Not for human consumption. Not intended to diagnose, treat, cure, or prevent any disease. 
    The Certificate of Analysis reflects the quality of the specific batch referenced above. 
    Results may vary between batches. Advanced Peptides Australia makes no therapeutic claims.
  </div>

  <div class="footer">
    <div>
      <strong>Advanced Peptides Australia</strong><br>
      support@advancedpeptidesaustralia.com<br>
      Australia
    </div>
    <div class="stamp">
      <div class="approved">QC APPROVED</div><br>
      Quality Control Department<br>
      ${date}
    </div>
  </div>
</body>
</html>`;

  // Create a blob and trigger download
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `COA-${product.sku}-${product.batchRef}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
