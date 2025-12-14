import { X } from 'lucide-react';
import { useState } from 'react';

interface LoanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoan: (data: {
    usuarioNome: string;
    usuarioEmail: string;
    dataDevolucao: string;
  }) => void;
  bookTitle: string;
}

export function LoanModal({ isOpen, onClose, onLoan, bookTitle }: LoanModalProps) {
  const [formData, setFormData] = useState({
    usuarioNome: '',
    usuarioEmail: '',
    dataDevolucao: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoan(formData);
    setFormData({ usuarioNome: '', usuarioEmail: '', dataDevolucao: '' });
    onClose();
  };

  // Calcula a data mínima (hoje) e máxima (30 dias a partir de hoje)
  const hoje = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const max = maxDate.toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Emprestar Livro</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Livro selecionado:</p>
            <p className="font-semibold text-gray-900">{bookTitle}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome do Usuário
            </label>
            <input
              type="text"
              required
              value={formData.usuarioNome}
              onChange={(e) =>
                setFormData({ ...formData, usuarioNome: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Digite o nome completo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email do Usuário
            </label>
            <input
              type="email"
              required
              value={formData.usuarioEmail}
              onChange={(e) =>
                setFormData({ ...formData, usuarioEmail: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="usuario@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data de Devolução
            </label>
            <input
              type="date"
              required
              min={hoje}
              max={max}
              value={formData.dataDevolucao}
              onChange={(e) =>
                setFormData({ ...formData, dataDevolucao: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Período máximo de empréstimo: 30 dias
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Confirmar Empréstimo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
