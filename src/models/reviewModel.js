const { getDB } = require('../data/db');
const { ObjectId } = require('mongodb');
function oid(id) { return new ObjectId(id); }
function addReview(review) { return getDB().collection('reviews').insertOne({ ...review, createdAt: new Date() }); }
function getProductReviews(productId) { return getDB().collection('reviews').find({ productId: oid(productId) }).sort({ createdAt: -1 }).toArray(); }
function getSellerReviews(sellerId) { return getDB().collection('reviews').find({ sellerId: oid(sellerId) }).sort({ createdAt: -1 }).toArray(); }
function getReviews() { return getDB().collection('reviews').find({}).sort({ createdAt: -1 }).toArray(); }
function deleteReview(id) { return getDB().collection('reviews').deleteOne({ _id: oid(id) }); }
module.exports = { addReview, getProductReviews, getSellerReviews, getReviews, deleteReview };
