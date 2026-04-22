import type { Book } from "../types/Book";

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

function BookItem({ book, onDelete, onToggleStatus }: BookItemProps) {
  return (
    <div
      style={{
        border: "1px solid #e2d2c2",
        backgroundColor: "#fffaf5",
        padding: "20px",
        marginBottom: "16px",
        borderRadius: "16px",
      }}
    >
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p>Status: {book.status}</p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => onToggleStatus(book)}>
          Alterar status
        </button>

        {book._id && (
          <button onClick={() => onDelete(book._id)}>
            Remover
          </button>
        )}
      </div>
    </div>
  );
}

export default BookItem;