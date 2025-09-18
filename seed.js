require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_STR, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => seed()).catch(console.error);

async function seed() {
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    const s1 = await Supplier.create({ name: 'Acme Pharma', address: 'Hanoi', phone: '0123' });
    const s2 = await Supplier.create({ name: 'HealthCorp', address: 'HCM', phone: '0456' });
    await Product.create({ name: 'Paracetamol', price: 10, quantity: 100, supplierId: s1._id });
    await Product.create({ name: 'Vitamin C', price: 5, quantity: 200, supplierId: s2._id });
    console.log('Seed done');
    process.exit();
}