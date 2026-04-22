import { useEffect, useState } from "react";
import axios from "axios";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import type { Book } from "./types/Book";

const API_URL = "https://crudcrud.com/api/91f6a22e0ac646258494dc226b269fb0/livros";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  // BUSCAR LIVROS (GET)
  async function fetchBooks() {
    try {
      const response = await axios.get<Book[]>(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
      alert("Erro ao carregar livros");
    } finally {
      setLoading(false);
    }
  }

  // ADICIONAR LIVRO (POST)
  async function addBook(newBook: Book) {
    try {
      const response = await axios.post<Book>(API_URL, newBook);
      setBooks((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar:", error);
      alert("Erro ao adicionar livro");
    }
  }

  // REMOVER LIVRO (DELETE)
  async function deleteBook(id: string) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      console.error("Erro ao remover:", error);
      alert("Erro ao remover livro");
    }
  }

  // ATUALIZAR STATUS (PUT) 
  async function updateStatus(book: Book) {
    if (!book._id) return;

    const novoStatus = book.status === "Lido" ? "Não lido" : "Lido";

    const livroAtualizado = {
      title: book.title,
      author: book.author,
      status: novoStatus,
    };

    try {
      await axios.put(`${API_URL}/${book._id}`, livroAtualizado);

      setBooks((prev) =>
        prev.map((b) =>
          b._id === book._id ? { ...b, status: novoStatus } : b
        )
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      alert("Erro ao atualizar status");
    }
  }

  // CARREGAR AO ABRIR
  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 20px" }}>
      <h1>Catálogo de Livros</h1>

      <BookForm onAddBook={addBook} />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <BookList
          books={books}
          onDelete={deleteBook}
          onToggleStatus={updateStatus}
        />
      )}
    </div>
  );
}

export default App;