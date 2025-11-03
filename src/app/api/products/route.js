export async function GET() {
  const products = [
    { id: 'p1', name: 'Tanjiro Hoodie', price: 65, category: 'Apparel', stock: 6 },
    { id: 'p2', name: 'Nezuko Plush', price: 35, category: 'Collectibles', stock: 5 },
    { id: 'p3', name: 'Rengoku Mug', price: 22, category: 'Accessories', stock: 8 },
    { id: 'p4', name: 'Giyu Poster', price: 18, category: 'Posters', stock: 10 },
    { id: 'p5', name: 'Shinobu T-Shirt', price: 40, category: 'Apparel', stock: 7 },
  ];

  return Response.json(products);
}