require('dotenv').config();

const express = require('express');
const session = require('express-session');
const path = require('path');

const { connectDB, getDB } = require('./data/db');
const seedUsers = require('./data/seedUsers');
const seedProducts = require('./data/seedProducts');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const customerRoutes = require('./routes/customerRoutes');
const sellerRoutes = require('./routes/sellerRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'tajny_klucz_sesji',
  resave: false,
  saveUninitialized: false
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', authRoutes);
app.use('/', productRoutes);
app.use('/customer', customerRoutes);
app.use('/seller', sellerRoutes);
app.use('/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).render('pages/error', {
    message: 'Nie znaleziono strony'
  });
});

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDB();

    const db = getDB();

    await seedUsers(db);
    await seedProducts(db);

    app.listen(PORT, () => {
      console.log(`Serwer działa na http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Błąd uruchamiania aplikacji:', error);
  }
}

start();