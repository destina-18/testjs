const books = [
  { id: 1, judul: 'TS Dasar', kategori: 'Pemrograman', harga: 150000, stok: 10 },
  { id: 2, judul: 'NestJS Lanjutan', kategori: 'Web', harga: 200000, stok: 5 },
  { id: 3, judul: 'Data Structures', kategori: 'Ilmu Komputer', harga: 180000, stok: 8 },
  { id: 4, judul: 'React Mastery', kategori: 'Web', harga: 220000, stok: 12 }
];

// Cari buku dengan stok terbesar
const maxStockBook = books.reduce((max, book) => (book.stok > max.stok ? book : max), books[0]);

// Tambahkan stok-nya sebanyak 10
maxStockBook.stok += 10;

console.log(maxStockBook);
