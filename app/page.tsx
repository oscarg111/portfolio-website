"use client";

import "./bookshelf.css";
import Book from "@/components/book";
import { useState, useEffect, useRef } from "react";
import type p5 from "p5";

export default function Home() {
  const wallRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  let books = [
    { title: "Test title 1", color: "#b60c0c" },
    { title: "Test title 2", color: "#29a72f" },
    { title: "Test title 3", color: "#294cbe" },
  ];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [itemsVisible, setItemsVisible] = useState<boolean | null>(false);

  const sleep = (ms: number) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  const bookOnClick = (index: number) => {
    if (index === selectedIndex) {
      setSelectedIndex(null);
    } else {
      setSelectedIndex(index);
    }
    console.log("Hello");
  };

  useEffect(() => {
    let wallInstance: p5 | null = null;
    let starsInstance: p5 | null = null;
    let theta = 0.9;
    let star_theta = 0.5;
    let d_theta = -0.05;

    import("p5").then((p5Module) => {
      const P5 = p5Module.default;

      if (!wallRef.current) return;
      if (!starsRef.current) return;

      const wallSketch = (p: p5) => {
        p.setup = async () => {
          p.createCanvas(window.innerWidth, window.innerHeight);
          p.noStroke();

          let rowSelect = 20;
          for (let i = 0; i < window.innerHeight; i += 10) {
            if (i % rowSelect == 0) {
              p.fill(94, 70, 44);
            } else p.fill(177, 118, 63);
            for (let j = 0; j < window.innerWidth; j += 10) {
              if (
                j > window.innerWidth * 0.5 + Math.floor(Math.random() * 30) &&
                i < window.innerHeight * 0.45 + Math.floor(Math.random() * 30)
              )
                continue;
              p.square(j, i, 10);
            }
            // await sleep(5);
          }

          // p.noStroke();
          // p.ellipse(p.mouseX, p.mouseY, 50, 50);
          setItemsVisible(true);
        };

        p.draw = async () => {};
      };

      const starsSketch = (p: p5) => {
        p.setup = async () => {
          let starCanvas = p.createCanvas(
            window.innerWidth * 0.5,
            window.innerHeight * 0.5,
          );
          p.noStroke();
          p.noSmooth();
          p.background(0, 0, 100);
          starCanvas.style("image-rendering", "pixelated");
          setItemsVisible(true);
        };

        p.draw = async () => {
          p.background(0, 0, 100);

          for (let x = 0; x < p.width; x++) {
            p.fill(0, 0, Math.random() * 100 + 100);
            p.square(
              x,
              (Math.sin(x ** Math.floor(Math.random() * 3)) +
                Math.cos(x ** Math.floor(Math.random() * 3))) *
                p.height,
              10,
            );
          }

          for (let x = -40; x < 40; x += 5) {
            // for (let y = 0; y < 30; y += 1) {}
            p.fill(166);
            let x_val = x;
            let y_val = Math.sqrt(1600 - x ** 2);

            let rot_x = x_val * Math.cos(theta) - y_val * Math.sin(theta);
            let rot_y = y_val * Math.cos(theta) + x_val * Math.sin(theta);
            // p.square(x_val, y_val, 10);
            p.square(rot_x + p.width - 200, rot_y + 100, 15);

            // p.fill(255, 255, 255);
            // let radius = 4;
            // let rot_x =
            //   (x + p.width - 50) * Math.cos(0.5) -
            //   (Math.sqrt(radius - (x * 1.2) ** 2) + 30) * Math.sin(0.5);
            // let rot_y =
            //   (Math.sqrt(radius - (x * 1.2) ** 2) + 30) * Math.cos(0.5) +
            //   (x + p.width - 50) * Math.sin(0.5);
            // if (rot_x && rot_y) p.square(rot_x, rot_y, 10);
          }
          for (let x = -40; x < 40; x += 5) {
            // for (let y = 0; y < 30; y += 1) {}
            p.fill(240);
            let x_val = x;
            let y_val = Math.sqrt(1600 - x ** 2);

            let rot_x = x_val * Math.cos(theta) - y_val * Math.sin(theta);
            let rot_y = y_val * Math.cos(theta) + x_val * Math.sin(theta);
            // p.square(x_val, y_val, 10);
            p.square(rot_x + p.width - 190, rot_y + 90, 15);

            // p.fill(255, 255, 255);
            // let radius = 4;
            // let rot_x =
            //   (x + p.width - 50) * Math.cos(0.5) -
            //   (Math.sqrt(radius - (x * 1.2) ** 2) + 30) * Math.sin(0.5);
            // let rot_y =
            //   (Math.sqrt(radius - (x * 1.2) ** 2) + 30) * Math.cos(0.5) +
            //   (x + p.width - 50) * Math.sin(0.5);
            // if (rot_x && rot_y) p.square(rot_x, rot_y, 10);
          }

          // make permanent stars and random stars

          let star_1_x = 100;
          let star_1_y = 100;

          let rot_star_1_x =
            star_1_x * Math.cos(star_theta) - star_1_y * Math.sin(star_theta);
          let rot_star_1_y =
            star_1_y * Math.cos(star_theta) + star_1_x * Math.sin(star_theta);
          // p.rotate(45);
          p.square(star_1_x, star_1_y, 10);

          star_theta += 0.05;

          p.fill(0, 0, Math.random() * 100 + 100);
          if (theta > 1 || theta < 0.6) d_theta *= -1;

          theta += d_theta;
          await sleep(100);
        };
      };

      wallInstance = new P5(wallSketch, wallRef.current);
      starsInstance = new P5(starsSketch, starsRef.current);
    });

    return () => {
      wallInstance?.remove();
      starsInstance?.remove();
    };
  }, []);

  return (
    <div className="bookshelf">
      {itemsVisible && (
        <div className="fade-in-items">
          <div className="shelf" style={{ width: "50%" }}>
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
      )}

      <div className="background-sketch" ref={wallRef} />
      <div className="background-sketch-stars" ref={starsRef} />
    </div>
  );
}
