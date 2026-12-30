"use client";

import { useEffect, useRef, useState } from "react";
import "./book.css";
import { BookType } from "@/types/book";

export default function Book({ bookInfo, isSelected, onClick }: BookType) {
  const bookRef = useRef<HTMLDivElement>(null);
  const [dx, setDx] = useState<number>(0);
  const [dy, setDy] = useState<number>(0);
  useEffect(() => {
    const rect = bookRef.current?.getBoundingClientRect();

    if (!rect) return;

    // let dx = window.innerWidth / 2;
    // let dy = window.innerHeight / 2;
    let dx = window.innerWidth / 2 - (rect?.left + rect?.width);
    let dy = window.innerHeight / 2 - (rect?.top + rect?.height) * 1.25;
    console.log(window.innerWidth, window.innerHeight);
    console.log("left: ", rect?.left);
    console.log("width: ", rect?.width);
    console.log("top: ", rect?.top);
    console.log("height: ", rect?.height);

    setDx(dx);
    setDy(dy);
  }, []);

  const bookOnClick = () => {
    onClick();
    console.log(dy, dx);
  };
  return (
    <div
      ref={bookRef}
      className={isSelected ? "book book--selected" : "book"}
      style={
        {
          "--dx": dx + "px",
          "--dy": dy + "px",
          "--book-color": bookInfo.color,
        } as React.CSSProperties
      }
      onClick={() => bookOnClick()}
    >
      <h2>{bookInfo.title}</h2>
    </div>
  );
}
