async function seedProducts(db) {
  await db.collection('products').deleteMany({});

  const sellers = await db
    .collection('users')
    .find({ role: 'seller' })
    .toArray();

  if (!sellers.length) {
    console.log('Brak sprzedawców.');
    return;
  }

  const s = (i) => sellers[i % sellers.length];

  await db.collection('products').insertMany([
    {
      name: 'Wędka karpiowa Jesiotr Pro 3.6m',
      description: 'Profesjonalna wędka do połowu jesiotrów.',
      price: 399,
      category: 'Wędki',
      sellerId: s(0)._id,
      sellerName: s(0).name,
      image: '/images/wedka.png',
      createdAt: new Date()
    },
    {
      name: 'Kołowrotek Sturgeon Master 6000',
      description: 'Mocny kołowrotek z hamulcem przednim.',
      price: 249,
      category: 'Kołowrotki',
      sellerId: s(1)._id,
      sellerName: s(1).name,
      image: '/images/kolowrotek.png',
      createdAt: new Date()
    },
    {
      name: 'Pellet Halibut 20mm',
      description: 'Skuteczny pellet na duże ryby.',
      price: 29,
      category: 'Przynęty',
      sellerId: s(2)._id,
      sellerName: s(2).name,
      image: '/images/pellet.png',
      createdAt: new Date()
    },
    {
      name: 'Zanęta Jesiotr Mix 5kg',
      description: 'Specjalistyczna zanęta na jesiotry i karpie.',
      price: 49,
      category: 'Zanęty',
      sellerId: s(3)._id,
      sellerName: s(3).name,
      image: '/images/zaneta.png',
      createdAt: new Date()
    },
    {
      name: 'Podbierak XXL',
      description: 'Duży podbierak do wyciągania okazów.',
      price: 119,
      category: 'Akcesoria',
      sellerId: s(0)._id,
      sellerName: s(0).name,
      image: '/images/siatka.png',
      createdAt: new Date()
    },
    {
      name: 'Krzesło Wędkarskie Komfort',
      description: 'Wygodne krzesło na wielogodzinne zasiadki.',
      price: 179,
      category: 'Wyposażenie',
      sellerId: s(1)._id,
      sellerName: s(1).name,
      image: '/images/krzeslo.png',
      createdAt: new Date()
    },
    {
      name: 'Sygnalizator Brań FishAlert',
      description: 'Elektroniczny sygnalizator brań.',
      price: 89,
      category: 'Elektronika',
      sellerId: s(2)._id,
      sellerName: s(2).name,
      image: '/images/fishalert.png',
      createdAt: new Date()
    },
    {
      name: 'Namiot Wędkarski 2-osobowy',
      description: 'Namiot na wielodniowe wyprawy wędkarskie.',
      price: 549,
      category: 'Wyposażenie',
      sellerId: s(3)._id,
      sellerName: s(3).name,
      image: '/images/namiot.png',
      createdAt: new Date()
    },
    {
      name: 'Koszulka Fanatycy Jesiotra Polskiego',
      description: 'Oficjalna koszulka społeczności Fanatycy Jesiotra Polskiego.',
      price: 59,
      category: 'Odzież',
      sellerId: s(0)._id,
      sellerName: s(0).name,
      image: '/images/koszulka.png',
      createdAt: new Date()
    },
    {
      name: 'Zestaw haczyków Sturgeon Strong',
      description: 'Komplet haczyków do połowu dużych jesiotrów.',
      price: 25,
      category: 'Akcesoria',
      sellerId: s(1)._id,
      sellerName: s(1).name,
      image: '/images/haczyki.png',
      createdAt: new Date()
    }
  ]);

  console.log('Dodano produkty');
}

module.exports = seedProducts;