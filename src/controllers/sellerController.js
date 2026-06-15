const { ObjectId } = require('mongodb');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const Review = require('../models/reviewModel');

exports.products = async (req, res) => {
  const products = await Product.getSellerProducts(req.session.user.id);
  res.render('pages/seller/products', { products });
};
exports.newProductForm = (req, res) => res.render('pages/seller/form', { product: {}, action: '/seller/products' });
exports.createProduct = async (req, res) => {
  await Product.createProduct({
    sellerId: new ObjectId(req.session.user.id),
    sellerEmail: req.session.user.email,
    name: req.body.name,
    category: req.body.category,
    description: req.body.description,
    price: Number(req.body.price),
    imageUrl: req.body.imageUrl || ''
  });
  res.redirect('/seller/products');
};
exports.editProductForm = async (req, res) => {
  const product = await Product.getProduct(req.params.id);
  if (!product || product.sellerId.toString() !== req.session.user.id) return res.status(403).render('pages/error', { message: 'Brak dostępu.' });
  res.render('pages/seller/form', { product, action: `/seller/products/${product._id}/edit` });
};
exports.updateProduct = async (req, res) => {
  await Product.updateProduct(req.params.id, req.session.user.id, {
    name: req.body.name,
    category: req.body.category,
    description: req.body.description,
    price: Number(req.body.price),
    imageUrl: req.body.imageUrl || ''
  });
  res.redirect('/seller/products');
};
exports.deleteProduct = async (req, res) => {
  await Product.deleteProduct(req.params.id, req.session.user.id);
  res.redirect('/seller/products');
};
exports.orders = async (req, res) => {
  const orders = await Order.getSellerOrders(req.session.user.id);
  res.render('pages/seller/orders', { orders, sellerId: req.session.user.id });
};
exports.reviews = async (req, res) => {
  const reviews = await Review.getSellerReviews(req.session.user.id);
  res.render('pages/seller/reviews', { reviews });
};
