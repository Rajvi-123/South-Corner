const mongoose = require('mongoose');

const billItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  subtotal: {
    type: Number,
    required: true
  }
});

const billSchema = new mongoose.Schema({
  billNumber: {
    type: String,
    required: true,
    unique: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  customer: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    }
  },
  items: [billItemSchema],
  subtotal: {
    type: Number,
    required: true
  },
  tax: {
    type: Number,
    required: true
  },
  taxRate: {
    type: Number,
    default: 0.05 // 5% GST
  },
  deliveryFee: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'upi', 'wallet'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  orderStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'],
    required: true
  },
  restaurantInfo: {
    name: {
      type: String,
      default: 'South Indian Restaurant'
    },
    address: {
      type: String,
      default: '123 Main Street, Bangalore, Karnataka 560001'
    },
    phone: {
      type: String,
      default: '+91 98765 43210'
    },
    email: {
      type: String,
      default: 'info@southindianrestaurant.com'
    },
    gstin: {
      type: String,
      default: '29AAAPL1234C1ZV'
    }
  },
  pdfPath: String,
  isGenerated: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Generate unique bill number
billSchema.pre('save', async function(next) {
  if (!this.billNumber) {
    const count = await this.constructor.countDocuments();
    this.billNumber = `BILL${Date.now()}${String(count).padStart(3, '0')}`;
  }
  next();
});

// Index for efficient queries
billSchema.index({ order: 1 });
billSchema.index({ billNumber: 1 });
billSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Bill', billSchema);
