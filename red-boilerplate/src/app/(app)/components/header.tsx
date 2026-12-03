
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-accent text-foreground">
      <div className="border p-2 shadow-2xl text-lg font-bold text-foreground">Header - Red Boilerplate</div>
      <nav className="border p-4 shadow-2xl space-x-4">
        <Link href="/" className="hover:border-2 hover:p-1 text-foreground">Home</Link>
        <Link href="/about" className="hover:border-2 hover:p-1 text-foreground">About</Link>
        <Link href="/contact" className="hover:border-2 hover:p-1 text-foreground">Contact</Link>
      </nav>
    </header>
  );
}
