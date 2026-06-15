const { getDB } = require('../data/db');
const { ObjectId } = require('mongodb');
function oid(id) { return new ObjectId(id); }
function createOrder(order) { return getDB().collection('orders').insertOne({ ...order, createdAt: new Date(), status: 'nowe' }); }
function getCustomerOrders(customerId) { return getDB().collection('orders').find({ customerId: oid(customerId) }).sort({ createdAt: -1 }).toArray(); }
function getSellerOrders(sellerId) { return getDB().collection('orders').find({ 'items.sellerId': oid(sellerId) }).sort({ createdAt: -1 }).toArray(); }
function getOrders() { return getDB().collection('orders').find({}).sort({ createdAt: -1 }).toArray(); }
function updateOrderStatus(id, status) { return getDB().collection('orders').updateOne({ _id: oid(id) }, { $set: { status } }); }
function deleteOrder(id) { return getDB().collection('orders').deleteOne({ _id: oid(id) }); }
module.exports = { createOrder, getCustomerOrders, getSellerOrders, getOrders, updateOrderStatus, deleteOrder };
