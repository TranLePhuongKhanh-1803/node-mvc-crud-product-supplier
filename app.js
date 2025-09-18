require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const methodOverride = require('method-override');
const path = require('path');

const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_STR, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err.message));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_STR }),
    cookie: { maxAge: 1000 * 60 * 60 * 2 }
}));

// make session user available in views
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// routes
app.use('/', productRoutes);
app.use('/', supplierRoutes);
app.use('/', authRoutes);

// fallback
app.use((req, res) => {
    res.status(404).send('Not Found');
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));