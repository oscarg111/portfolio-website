import "./book.css";
import { BookType } from "@/types/book";

export default function Book({ bookProps }: any) {
  return (
    <div className="book">
      <h2>{bookProps.title}</h2>
    </div>
  );
}
