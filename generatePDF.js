const puppeteer = require('puppeteer');
const path = require('path');

const generateBillPDF = async (billData) => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // HTML template for the bill
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Bill - ${billData.billNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: white;
          }
          .bill-container {
            max-width: 600px;
            margin: 0 auto;
            border: 1px solid #ddd;
            padding: 20px;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
            margin-bottom: 20px;
          }
          .restaurant-name {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 5px;
          }
          .restaurant-address {
            font-size: 12px;
            color: #666;
            margin-bottom: 5px;
          }
          .bill-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
          }
          .bill-number {
            font-size: 18px;
            font-weight: bold;
          }
          .bill-date {
            font-size: 14px;
            color: #666;
          }
          .customer-info {
            margin-bottom: 20px;
            padding: 10px;
            background: #f9f9f9;
          }
          .customer-info h3 {
            margin: 0 0 10px 0;
            font-size: 16px;
          }
          .customer-info p {
            margin: 5px 0;
            font-size: 14px;
          }
          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .items-table th,
          .items-table td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
          }
          .items-table th {
            background: #f5f5f5;
            font-weight: bold;
          }
          .items-table .text-right {
            text-align: right;
          }
          .totals {
            margin-top: 20px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
            font-size: 14px;
          }
          .total-row.grand-total {
            font-weight: bold;
            font-size: 16px;
            border-top: 1px solid #333;
            padding-top: 5px;
          }
          .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            text-align: center;
            font-size: 12px;
            color: #666;
          }
          .status {
            display: inline-block;
            padding: 5px 10px;
            border-radius: 3px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
          }
          .status.pending { background: #fff3cd; color: #856404; }
          .status.confirmed { background: #cce5ff; color: #004085; }
          .status.preparing { background: #fff3cd; color: #856404; }
          .status.ready { background: #d4edda; color: #155724; }
          .status.delivered { background: #d4edda; color: #155724; }
          .status.cancelled { background: #f8d7da; color: #721c24; }
        </style>
      </head>
      <body>
        <div class="bill-container">
          <div class="header">
            <div class="restaurant-name">${billData.restaurantInfo.name}</div>
            <div class="restaurant-address">${billData.restaurantInfo.address}</div>
            <div class="restaurant-address">Phone: ${billData.restaurantInfo.phone} | Email: ${billData.restaurantInfo.email}</div>
            <div class="restaurant-address">GSTIN: ${billData.restaurantInfo.gstin}</div>
          </div>

          <div class="bill-info">
            <div class="bill-number">Bill: ${billData.billNumber}</div>
            <div class="bill-date">Date: ${new Date(billData.createdAt).toLocaleDateString('en-IN')}</div>
          </div>

          <div class="customer-info">
            <h3>Customer Information</h3>
            <p><strong>Name:</strong> ${billData.customer.name}</p>
            <p><strong>Email:</strong> ${billData.customer.email}</p>
            <p><strong>Phone:</strong> ${billData.customer.phone}</p>
          </div>

          <div class="order-status">
            <strong>Order Status: </strong>
            <span class="status ${billData.orderStatus}">${billData.orderStatus.replace('-', ' ')}</span>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th class="text-right">Price</th>
                <th class="text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${billData.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td class="text-right">₹${item.price.toFixed(2)}</td>
                  <td class="text-right">₹${item.subtotal.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="totals">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>₹${billData.subtotal.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span>Tax (${(billData.taxRate * 100).toFixed(0)}% GST):</span>
              <span>₹${billData.tax.toFixed(2)}</span>
            </div>
            ${billData.deliveryFee > 0 ? `
              <div class="total-row">
                <span>Delivery Fee:</span>
                <span>₹${billData.deliveryFee.toFixed(2)}</span>
              </div>
            ` : ''}
            ${billData.discount > 0 ? `
              <div class="total-row">
                <span>Discount:</span>
                <span>-₹${billData.discount.toFixed(2)}</span>
              </div>
            ` : ''}
            <div class="total-row grand-total">
              <span>Total Amount:</span>
              <span>₹${billData.totalAmount.toFixed(2)}</span>
            </div>
            <div class="total-row">
              <span>Payment Method:</span>
              <span>${billData.paymentMethod.toUpperCase()}</span>
            </div>
            <div class="total-row">
              <span>Payment Status:</span>
              <span>${billData.paymentStatus.toUpperCase()}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for dining with us!</p>
            <p>This is a computer-generated bill and does not require a signature.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await page.setContent(htmlContent);
    
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      }
    });

    await browser.close();

    return pdfBuffer;
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error('Failed to generate PDF');
  }
};

module.exports = { generateBillPDF };
