import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between p-4 bg-accent text-white">
      <div className="border p-3 shadow-2xl text-sm text-accent-foreground">© {new Date().getFullYear()} Red Boilerplate</div>
      <nav className="space-x-4 border p-4 shadow-2xl">
       <Link href="/about" className="hover:border-2 hover:p-1 text-accent-foreground">Privacy Policy</Link>
        <Link href="/contact" className="hover:border-2 hover:p-1 text-accent-foreground">Terms of Service</Link>
      </nav>
    </footer>
  );
}
