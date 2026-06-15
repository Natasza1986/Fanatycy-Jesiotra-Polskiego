const { hashPassword } = require('../crypto/hash');

async function seedUsers(db) {
  const users = [
    { name: 'Administrator', email: 'admin@jesiotr.pl', password: 'admin123', role: 'admin' },
    { name: 'JesiotrShop', email: 'shop@jesiotr.pl', password: 'haslo123', role: 'seller' },
    { name: 'SturgeonKing', email: 'king@jesiotr.pl', password: 'haslo123', role: 'seller' },
    { name: 'WędkarskiBazar', email: 'bazar@jesiotr.pl', password: 'haslo123', role: 'seller' },
    { name: 'Karolina Wędkarz', email: 'karolina@jesiotr.pl', password: 'haslo123', role: 'seller' }
  ];

  for (const user of users) {
    await db.collection('users').updateOne(
      { email: user.email },
      {
        $setOnInsert: {
          name: user.name,
          email: user.email,
          passwordHash: hashPassword(user.password),
          role: user.role,
          addressEncrypted: '',
          createdAt: new Date()
        }
      },
      { upsert: true }
    );
  }

  console.log('Seed użytkowników gotowy');
}

module.exports = seedUsers;