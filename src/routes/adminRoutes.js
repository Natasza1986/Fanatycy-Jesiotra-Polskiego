const router = require('express').Router();
const c = require('../controllers/adminController');
const requireLogin = require('../middleware/requireLogin');
const requireRole = require('../middleware/requireRole');

router.use(requireLogin, requireRole('admin'));
router.get('/', c.dashboard);
router.post('/users/:id/role', c.updateUserRole);
router.post('/users/:id/delete', c.deleteUser);
router.get('/products/new', c.newProductForm);
router.post('/products', c.createProduct);
router.get('/products/:id/edit', c.editProductForm);
router.post('/products/:id/edit', c.updateProduct);
router.post('/products/:id/delete', c.deleteProduct);
router.post('/orders/:id/status', c.updateOrderStatus);
router.post('/orders/:id/delete', c.deleteOrder);
router.post('/reviews/:id/delete', c.deleteReview);

module.exports = router;
