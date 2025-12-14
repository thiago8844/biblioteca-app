import { Book, Calendar, User } from "lucide-react";

interface BookCardProps {
  book: {
    id: string;
    titulo: string;
    autor: string;
    isbn: string;
    categoria: string;
    status: "disponivel" | "emprestado";
    emprestadoPara?: string;
    dataEmprestimo?: string;
    dataDevolucao?: string;
  };
  onEmprestar: (bookId: string) => void;
  onDevolver: (bookId: string) => void;
}

export function BookCard({
  book,
  onEmprestar,
  onDevolver,
}: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col h-full">
      {/* Conteúdo */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Book className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {book.titulo}
              </h3>
              <p className="text-sm text-gray-600">
                {book.autor}
              </p>
            </div>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              book.status === "disponivel"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {book.status === "disponivel"
              ? "Disponível"
              : "Emprestado"}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex gap-2 text-sm text-gray-600">
            <span className="font-medium">ISBN:</span>
            <span>{book.isbn}</span>
          </div>

          <div className="flex gap-2 text-sm text-gray-600">
            <span className="font-medium">Categoria:</span>
            <span>{book.categoria}</span>
          </div>

          {book.status === "emprestado" && (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>{book.emprestadoPara}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Devolução: {book.dataDevolucao}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Botão sempre no final */}
      <div className="mt-auto">
        {book.status === "disponivel" ? (
          <button
            onClick={() => onEmprestar(book.id)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Emprestar Livro
          </button>
        ) : (
          <button
            onClick={() => onDevolver(book.id)}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer"
          >
            Registrar Devolução
          </button>
        )}
      </div>
    </div>
  );
}