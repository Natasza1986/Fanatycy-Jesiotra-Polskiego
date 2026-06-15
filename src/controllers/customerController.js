const { ObjectId } = require('mongodb');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const Review = require('../models/reviewModel');
const { encrypt } = require('../crypto/encrypt');

function cart(req) {
  if (!req.session.cart) req.session.cart = [];
  return req.session.cart;
}

exports.addToCart = async (req, res) => {
  const product = await Product.getProduct(req.params.id);
  if (!product) return res.redirect('/products');
  const existing = cart(req).find(i => i.productId === req.params.id);
  if (existing) existing.quantity += 1;
  else cart(req).push({ productId: req.params.id, quantity: 1 });
  res.redirect('/customer/cart');
};

exports.cart = async (req, res) => {
  const items = [];
  for (const item of cart(req)) {
    const product = await Product.getProduct(item.productId);
    if (product) items.push({ product, quantity: item.quantity, lineTotal: product.price * item.quantity });
  }
  const total = items.reduce((sum, i) => sum + i.lineTotal, 0);
  res.render('pages/customer/cart', { items, total });
};

exports.removeFromCart = (req, res) => {
  req.session.cart = cart(req).filter(i => i.productId !== req.params.id);
  res.redirect('/customer/cart');
};

exports.order = async (req, res) => {
  const items = [];
  for (const item of cart(req)) {
    const product = await Product.getProduct(item.productId);
    if (product) items.push({ productId: product._id, sellerId: product.sellerId, name: product.name, price: product.price, quantity: item.quantity });
  }
  if (!items.length) return res.redirect('/customer/cart');
  await Order.createOrder({
    customerId: new ObjectId(req.session.user.id),
    customerEmail: req.session.user.email,
    addressEncrypted: encrypt(req.body.address || ''),
    items,
    total: items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  });
  req.session.cart = [];
  res.redirect('/customer/orders');
};

exports.orders = async (req, res) => {
  const orders = await Order.getCustomerOrders(req.session.user.id);
  res.render('pages/customer/orders', { orders });
};

exports.addReview = async (req, res) => {
  const product = await Product.getProduct(req.params.id);
  if (!product) return res.redirect('/products');
  await Review.addReview({
    productId: product._id,
    sellerId: product.sellerId,
    customerId: new ObjectId(req.session.user.id),
    customerEmail: req.session.user.email,
    rating: Number(req.body.rating),
    comment: req.body.comment
  });
  res.redirect(`/products/${req.params.id}`);
};
