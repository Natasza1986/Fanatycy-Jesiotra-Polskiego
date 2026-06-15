const { getDB } = require('../data/db');
const { ObjectId } = require('mongodb');

function oid(id) { return new ObjectId(id); }
function findUserByEmail(email) { return getDB().collection('users').findOne({ email }); }
function findUserById(id) { return getDB().collection('users').findOne({ _id: oid(id) }); }
function createUser(user) { return getDB().collection('users').insertOne(user); }
function getUsers() { return getDB().collection('users').find({}).sort({ createdAt: -1 }).toArray(); }
function updateUserRole(id, role) { return getDB().collection('users').updateOne({ _id: oid(id) }, { $set: { role } }); }
function deleteUser(id) { return getDB().collection('users').deleteOne({ _id: oid(id) }); }

module.exports = { findUserByEmail, findUserById, createUser, getUsers, updateUserRole, deleteUser };
