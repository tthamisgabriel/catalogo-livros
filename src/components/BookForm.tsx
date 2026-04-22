import { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types/Book";

interface BookFormProps {
  onAddBook: (book: Book) => void;
}

function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !author.trim()) {
      alert("Preencha título e autor.");
      return;
    }

    onAddBook({
      title,
      author,
      status,
    });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "32px",
        backgroundColor: "#fdf7f2",
        padding: "24px",
        borderRadius: "16px",
        border: "1px solid #eadccf",
        boxShadow: "0 4px 10px rgba(92, 64, 51, 0.05)",
      }}
    >
      <div style={{ marginBottom: "18px" }}>
        <label>Título</label>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div style={{ marginBottom: "18px" }}>
        <label>Autor</label>
        <input
          type="text"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
      </div>

      <div style={{ marginBottom: "22px" }}>
        <label>Status</label>
        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as "Lido" | "Não lido")
          }
        >
          <option value="Lido">Lido</option>
          <option value="Não lido">Não lido</option>
        </select>
      </div>

      <button type="submit">Adicionar livro</button>
    </form>
  );
}

export default BookForm;