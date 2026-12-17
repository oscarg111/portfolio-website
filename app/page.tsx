import NavBar from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";
import "./bookshelf.css";
import Book from "@/components/book";

export default function Home() {
  let books = [
    { title: "Test title 1", color: "#FFFFFF" },
    { title: "Test title 2", color: "#FFFFFF" },
    { title: "Test title 3", color: "#FFFFFF" },
  ];

  return (
    <div className="bookshelf">
      <div className="shelf">
        {books.map((book, index) => (
          <Book key={index} bookProps={book} />
        ))}
      </div>
      <div className="shelf"></div>
      <div className="shelf"></div>
    </div>
  );
}
