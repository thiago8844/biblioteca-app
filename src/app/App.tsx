import { useState } from 'react';
import { Book, BookOpen, Users, TrendingUp, Plus, Search, Filter } from 'lucide-react';
import { BookCard } from './components/BookCard';
import { AddBookModal } from './components/AddBookModal';
import { LoanModal } from './components/LoanModal';
import { StatsCard } from './components/StatsCard';

interface BookData {
  id: string;
  titulo: string;
  autor: string;
  isbn: string;
  categoria: string;
  status: 'disponivel' | 'emprestado';
  emprestadoPara?: string;
  dataEmprestimo?: string;
  dataDevolucao?: string;
}

export default function App() {
  const [books, setBooks] = useState<BookData[]>([
    {
      id: '1',
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis',
      isbn: '978-8535911664',
      categoria: 'Romance',
      status: 'disponivel',
    },
    {
      id: '2',
      titulo: 'O Cortiço',
      autor: 'Aluísio Azevedo',
      isbn: '978-8508040537',
      categoria: 'Romance',
      status: 'emprestado',
      emprestadoPara: 'Maria Silva',
      dataEmprestimo: '05/12/2024',
      dataDevolucao: '20/12/2024',
    },
    {
      id: '3',
      titulo: 'Grande Sertão: Veredas',
      autor: 'Guimarães Rosa',
      isbn: '978-8520925461',
      categoria: 'Ficção',
      status: 'disponivel',
    },
    {
      id: '4',
      titulo: 'Memórias Póstumas de Brás Cubas',
      autor: 'Machado de Assis',
      isbn: '978-8508171170',
      categoria: 'Romance',
      status: 'emprestado',
      emprestadoPara: 'João Santos',
      dataEmprestimo: '08/12/2024',
      dataDevolucao: '22/12/2024',
    },
    {
      id: '5',
      titulo: 'Capitães da Areia',
      autor: 'Jorge Amado',
      isbn: '978-8535914048',
      categoria: 'Ficção',
      status: 'disponivel',
    },
    {
      id: '6',
      titulo: 'A Hora da Estrela',
      autor: 'Clarice Lispector',
      isbn: '978-8520937655',
      categoria: 'Romance',
      status: 'disponivel',
    },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleAddBook = (bookData: {
    titulo: string;
    autor: string;
    isbn: string;
    categoria: string;
  }) => {
    const newBook: BookData = {
      id: Date.now().toString(),
      ...bookData,
      status: 'disponivel',
    };
    setBooks([...books, newBook]);
  };

  const handleLoanBook = (bookId: string) => {
    setSelectedBookId(bookId);
    setIsLoanModalOpen(true);
  };

  const handleConfirmLoan = (data: {
    usuarioNome: string;
    usuarioEmail: string;
    dataDevolucao: string;
  }) => {
    if (!selectedBookId) return;

    const hoje = new Date().toLocaleDateString('pt-BR');
    const dataDevolucao = new Date(data.dataDevolucao).toLocaleDateString('pt-BR');

    setBooks(
      books.map((book) =>
        book.id === selectedBookId
          ? {
              ...book,
              status: 'emprestado',
              emprestadoPara: data.usuarioNome,
              dataEmprestimo: hoje,
              dataDevolucao: dataDevolucao,
            }
          : book
      )
    );
    setSelectedBookId(null);
  };

  const handleReturnBook = (bookId: string) => {
    setBooks(
      books.map((book) =>
        book.id === bookId
          ? {
              ...book,
              status: 'disponivel',
              emprestadoPara: undefined,
              dataEmprestimo: undefined,
              dataDevolucao: undefined,
            }
          : book
      )
    );
  };

  const totalLivros = books.length;
  const livrosDisponiveis = books.filter((b) => b.status === 'disponivel').length;
  const livrosEmprestados = books.filter((b) => b.status === 'emprestado').length;
  const usuariosAtivos = new Set(
    books.filter((b) => b.emprestadoPara).map((b) => b.emprestadoPara)
  ).size;

  // Filtros
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.autor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.includes(searchTerm);

    const matchesCategory =
      filterCategory === 'all' || book.categoria === filterCategory;

    const matchesStatus =
      filterStatus === 'all' || book.status === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = Array.from(new Set(books.map((b) => b.categoria)));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Book className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Biblioteca Fácil – Painel Administrativo
                </h1>
                <p className="text-sm text-gray-600">
                  Gestão completa de livros e empréstimos
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Adicionar Livro
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total de Livros"
            value={totalLivros}
            icon={Book}
            color="blue"
          />
          <StatsCard
            title="Livros Disponíveis"
            value={livrosDisponiveis}
            icon={BookOpen}
            color="green"
          />
          <StatsCard
            title="Livros Emprestados"
            value={livrosEmprestados}
            icon={TrendingUp}
            color="orange"
          />
          <StatsCard
            title="Usuários Ativos"
            value={usuariosAtivos}
            icon={Users}
            color="purple"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por título, autor ou ISBN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas as Categorias</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os Status</option>
              <option value="disponivel">Disponível</option>
              <option value="emprestado">Emprestado</option>
            </select>
          </div>
        </div>

        {/* Books Grid */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Acervo ({filteredBooks.length} {filteredBooks.length === 1 ? 'livro' : 'livros'})
          </h2>
          {filteredBooks.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Book className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum livro encontrado
              </h3>
              <p className="text-gray-600">
                Tente ajustar os filtros ou adicione um novo livro ao acervo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onEmprestar={handleLoanBook}
                  onDevolver={handleReturnBook}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <AddBookModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddBook}
      />

      {selectedBookId && (
        <LoanModal
          isOpen={isLoanModalOpen}
          onClose={() => {
            setIsLoanModalOpen(false);
            setSelectedBookId(null);
          }}
          onLoan={handleConfirmLoan}
          bookTitle={
            books.find((b) => b.id === selectedBookId)?.titulo || ''
          }
        />
      )}
    </div>
  );
}
