import Link from "next/link";

export default function Navbar() {
  return (
   <nav className="flex gap-6 bg-gray-900 p-4 text-white">
      <Link href="/">LOGO</Link>
      <Link href="/home">HOME</Link>
      <Link href="/about">About</Link>
      <Link href="/products">Products</Link>
      <Link href="/static">STATIC</Link>
      <Link href="/isr">ISR</Link>
      <Link href="/dynamic">DYNAMIC</Link>
      <Link href="/userlist">USER LIST</Link>
      <Link href="/createuser">USER CREATE</Link>
      
    </nav>
  );
}
