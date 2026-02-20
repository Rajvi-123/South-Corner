const express = require('express');
const Bill = require('../models/Bill');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');
const { generateBillPDF } = require('../utils/generatePDF');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// @route   POST /api/bills/generate/:orderId
// @desc    Generate bill for an order
// @access  Private
router.post('/generate/:orderId', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId)
      .populate('customer', 'name email phone address')
      .populate('items.menuItem', 'name price');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin/staff
    if (order.customer._id.toString() !== req.user.id && 
        !['admin', 'staff'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to generate bill for this order'
      });
    }

    // Check if bill already exists
    const existingBill = await Bill.findOne({ order: order._id });
    if (existingBill) {
      return res.status(400).json({
        success: false,
        message: 'Bill already generated for this order'
      });
    }

    // Prepare bill items
    const billItems = order.items.map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      subtotal: item.price * item.quantity
    }));

    // Create bill
    const bill = await Bill.create({
      order: order._id,
      customer: {
        name: order.customer.name,
        email: order.customer.email,
        phone: order.customer.phone
      },
      items: billItems,
      subtotal: order.subtotal,
      tax: order.tax,
      taxRate: order.taxRate,
      deliveryFee: order.deliveryFee,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      orderStatus: order.status
    });

    // Generate PDF
    const billData = {
      ...bill.toObject(),
      createdAt: bill.createdAt
    };

    const pdfBuffer = await generateBillPDF(billData);

    // Save PDF to file system (optional)
    const pdfPath = path.join(__dirname, '../bills', `${bill.billNumber}.pdf`);
    
    // Ensure bills directory exists
    const billsDir = path.dirname(pdfPath);
    if (!fs.existsSync(billsDir)) {
      fs.mkdirSync(billsDir, { recursive: true });
    }

    fs.writeFileSync(pdfPath, pdfBuffer);

    // Update bill with PDF path
    bill.pdfPath = pdfPath;
    bill.isGenerated = true;
    await bill.save();

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${bill.billNumber}.pdf"`);
    res.send(pdfBuffer);

  } catch (error) {
    console.error('Generate bill error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/bills/:id
// @desc    Get single bill
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('order', 'orderNumber createdAt')
      .populate({
        path: 'order',
        populate: {
          path: 'customer',
          select: 'name email phone'
        }
      });

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    // Check if user owns the bill or is admin/staff
    if (bill.order.customer._id.toString() !== req.user.id && 
        !['admin', 'staff'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this bill'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        bill
      }
    });
  } catch (error) {
    console.error('Get bill error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/bills/download/:id
// @desc    Download bill PDF
// @access  Private
router.get('/download/:id', protect, async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('order', 'customer');

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'Bill not found'
      });
    }

    // Check if user owns the bill or is admin/staff
    if (bill.order.customer.toString() !== req.user.id && 
        !['admin', 'staff'].includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to download this bill'
      });
    }

    if (!bill.isGenerated || !bill.pdfPath) {
      return res.status(400).json({
        success: false,
        message: 'Bill PDF not generated yet'
      });
    }

    // Check if PDF file exists
    if (!fs.existsSync(bill.pdfPath)) {
      return res.status(404).json({
        success: false,
        message: 'PDF file not found'
      });
    }

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${bill.billNumber}.pdf"`);
    
    // Send PDF file
    const pdfBuffer = fs.readFileSync(bill.pdfPath);
    res.send(pdfBuffer);

  } catch (error) {
    console.error('Download bill error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/bills
// @desc    Get all bills (Admin/Staff)
// @access  Private (Admin/Staff)
router.get('/', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { page = 1, limit = 20, startDate, endDate, status } = req.query;
    
    const query = {};
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    
    if (status) {
      query.orderStatus = status;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const bills = await Bill.find(query)
      .populate('order', 'orderNumber')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Bill.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        bills,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum)
        }
      }
    });
  } catch (error) {
    console.error('Get bills error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// @route   GET /api/bills/stats
// @desc    Get bill statistics
// @access  Private (Admin/Staff)
router.get('/stats/dashboard', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      totalBills,
      todayBills,
      weekBills,
      monthBills,
      totalRevenue,
      todayRevenue,
      weekRevenue,
      monthRevenue
    ] = await Promise.all([
      Bill.countDocuments(),
      Bill.countDocuments({ createdAt: { $gte: startOfDay } }),
      Bill.countDocuments({ createdAt: { $gte: startOfWeek } }),
      Bill.countDocuments({ createdAt: { $gte: startOfMonth } }),
      Bill.aggregate([
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]),
      Bill.aggregate([
        { $match: { createdAt: { $gte: startOfDay } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]),
      Bill.aggregate([
        { $match: { createdAt: { $gte: startOfWeek } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]),
      Bill.aggregate([
        { $match: { createdAt: { $gte: startOfMonth } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    ]);

    res.status(200).json({
      success: true,
      data: {
        stats: {
          totalBills,
          todayBills,
          weekBills,
          monthBills,
          totalRevenue: totalRevenue[0]?.total || 0,
          todayRevenue: todayRevenue[0]?.total || 0,
          weekRevenue: weekRevenue[0]?.total || 0,
          monthRevenue: monthRevenue[0]?.total || 0
        }
      }
    });
  } catch (error) {
    console.error('Get bill stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;
