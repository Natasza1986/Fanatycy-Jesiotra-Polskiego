const Product = require('../models/productModel');
const Review = require('../models/reviewModel');

exports.list = async (req, res) => {
  const products = await Product.getProducts(req.query);
  res.render('pages/products/list', { products, query: req.query });
};

exports.details = async (req, res) => {
  const product = await Product.getProduct(req.params.id);
  if (!product) return res.status(404).render('pages/error', { message: 'Produkt nie istnieje.' });
  const reviews = await Review.getProductReviews(req.params.id);
  res.render('pages/products/details', { product, reviews });
};
