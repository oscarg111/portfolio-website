import Link from "next/link";

export default function NavBar() {
  return (
    <nav>
      <Link href="/projects">Projects</Link>
      <Link href="/">Home</Link>
    </nav>
  );
}
