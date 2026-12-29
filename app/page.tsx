"use client";

import NavBar from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";
import "./bookshelf.css";
import Book from "@/components/book";
import { useState } from "react";

export default function Home() {
  let books = [
    { title: "Test title 1", color: "#FFFFFF" },
    { title: "Test title 2", color: "#FFFFFF" },
    { title: "Test title 3", color: "#FFFFFF" },
  ];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const bookOnClick = (index: number) => {
    if (index === selectedIndex) {
      setSelectedIndex(null);
    } else {
      setSelectedIndex(index);
    }
    console.log("Hello");
  };

  return (
    <div className="bookshelf">
      <div className="shelf">
        {books.map((book, index) => (
          <Book
            key={index}
            bookInfo={book}
            isSelected={selectedIndex === index}
            onClick={() => bookOnClick(index)}
          />
        ))}
      </div>
      <div className="shelf"></div>
      <div className="shelf"></div>
    </div>
  );
}
