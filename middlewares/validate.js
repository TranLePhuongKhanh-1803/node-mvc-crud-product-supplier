const mongoose = require('mongoose');

module.exports.validateProduct = (req, res, next) => {
    const { name, price, quantity, supplierId } = req.body;
    const errors = [];
    if (!name || name.trim().length < 2) errors.push('Name must be at least 2 chars');
    if (isNaN(price) || Number(price) < 0) errors.push('Price invalid');
    if (isNaN(quantity) || Number(quantity) < 0) errors.push('Quantity invalid');
    if (!supplierId || !mongoose.Types.ObjectId.isValid(supplierId)) errors.push('Supplier required');
    if (errors.length) {
        // if request expects json -> API, else re-render form
        if (req.xhr || req.headers.accept.indexOf('json') > -1) return res.status(400).json({ errors });
        const suppliers = []; // minimal: you can fetch suppliers in controller if re-render
        return res.render('products/new', { errors, product: req.body, suppliers });
    }
    next();
};