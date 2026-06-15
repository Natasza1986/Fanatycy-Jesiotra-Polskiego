const { ObjectId } = require('mongodb');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const Review = require('../models/reviewModel');

const roles = ['customer', 'seller', 'admin'];
const statuses = ['nowe', 'w realizacji', 'wysłane', 'zakończone', 'anulowane'];

exports.dashboard = async (req, res) => {
  const [users, products, orders, reviews] = await Promise.all([
    User.getUsers(),
    Product.getProducts({}),
    Order.getOrders(),
    Review.getReviews()
  ]);
  res.render('pages/admin/dashboard', { users, products, orders, reviews, roles, statuses });
};

exports.updateUserRole = async (req, res) => {
  const role = roles.includes(req.body.role) ? req.body.role : 'customer';
  await User.updateUserRole(req.params.id, role);
  if (req.params.id === req.session.user.id) req.session.user.role = role;
  res.redirect('/admin#users');
};

exports.deleteUser = async (req, res) => {
  if (req.params.id === req.session.user.id) return res.status(400).render('pages/error', { message: 'Nie możesz usunąć własnego konta administratora.' });
  await User.deleteUser(req.params.id);
  res.redirect('/admin#users');
};

exports.newProductForm = (req, res) => res.render('pages/admin/product-form', { product: {}, action: '/admin/products' });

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
  res.redirect('/admin#products');
};

exports.editProductForm = async (req, res) => {
  const product = await Product.getProduct(req.params.id);
  if (!product) return res.status(404).render('pages/error', { message: 'Produkt nie istnieje.' });
  res.render('pages/admin/product-form', { product, action: `/admin/products/${product._id}/edit` });
};

exports.updateProduct = async (req, res) => {
  await Product.updateAnyProduct(req.params.id, {
    name: req.body.name,
    category: req.body.category,
    description: req.body.description,
    price: Number(req.body.price),
    imageUrl: req.body.imageUrl || ''
  });
  res.redirect('/admin#products');
};

exports.deleteProduct = async (req, res) => {
  await Product.deleteAnyProduct(req.params.id);
  res.redirect('/admin#products');
};

exports.updateOrderStatus = async (req, res) => {
  const status = statuses.includes(req.body.status) ? req.body.status : 'nowe';
  await Order.updateOrderStatus(req.params.id, status);
  res.redirect('/admin#orders');
};

exports.deleteOrder = async (req, res) => {
  await Order.deleteOrder(req.params.id);
  res.redirect('/admin#orders');
};

exports.deleteReview = async (req, res) => {
  await Review.deleteReview(req.params.id);
  res.redirect('/admin#reviews');
};
