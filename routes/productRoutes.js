const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { isLoggedIn } = require('../middlewares/auth');
const { validateProduct } = require('../middlewares/validate');

router.get('/', ctrl.index); // homepage: list products
router.get('/products/new', isLoggedIn, ctrl.newForm);
router.post('/products', isLoggedIn, validateProduct, ctrl.create);
router.get('/products/:id/edit', isLoggedIn, ctrl.editForm);
router.put('/products/:id', isLoggedIn, validateProduct, ctrl.update);
router.delete('/products/:id', isLoggedIn, ctrl.delete);

module.exports = router;