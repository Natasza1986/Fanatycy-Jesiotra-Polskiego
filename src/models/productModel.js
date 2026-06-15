const { getDB } = require('../data/db');
const { ObjectId } = require('mongodb');
function oid(id) { return new ObjectId(id); }
function buildFilter(q = {}) {
  const filter = {};
  if (q.search) filter.$text = { $search: q.search };
  if (q.category) filter.category = q.category;
  if (q.minPrice) filter.price = { ...(filter.price || {}), $gte: Number(q.minPrice) };
  if (q.maxPrice) filter.price = { ...(filter.price || {}), $lte: Number(q.maxPrice) };
  return filter;
}
function sortBy(value) {
  if (value === 'price_asc') return { price: 1 };
  if (value === 'price_desc') return { price: -1 };
  if (value === 'name') return { name: 1 };
  return { createdAt: -1 };
}
function getProducts(query = {}) { return getDB().collection('products').find(buildFilter(query)).sort(sortBy(query.sort)).toArray(); }
function getProduct(id) { return getDB().collection('products').findOne({ _id: oid(id) }); }
function getSellerProducts(sellerId) { return getDB().collection('products').find({ sellerId: oid(sellerId) }).sort({ createdAt: -1 }).toArray(); }
function createProduct(data) { return getDB().collection('products').insertOne({ ...data, createdAt: new Date() }); }
function updateProduct(id, sellerId, data) { return getDB().collection('products').updateOne({ _id: oid(id), sellerId: oid(sellerId) }, { $set: data }); }
function deleteProduct(id, sellerId) { return getDB().collection('products').deleteOne({ _id: oid(id), sellerId: oid(sellerId) }); }
function updateAnyProduct(id, data) { return getDB().collection('products').updateOne({ _id: oid(id) }, { $set: data }); }
function deleteAnyProduct(id) { return getDB().collection('products').deleteOne({ _id: oid(id) }); }
module.exports = { getProducts, getProduct, getSellerProducts, createProduct, updateProduct, deleteProduct, updateAnyProduct, deleteAnyProduct };
