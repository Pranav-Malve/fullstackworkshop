export default function Header() {
  return (
    <div className="flex items-center justify-between bg-slate-800 px-8 py-4 text-white">
      <a href="/" className="text-xl font-bold">
        MyBrand
      </a>
      <nav className="flex gap-6 text-slate-300">
        <a href="#home" className="hover:text-white">
          Home
        </a>
        <a href="#about" className="hover:text-white">
          About
        </a>
        <a href="#contact" className="hover:text-white">
          Contact
        </a>
      </nav>
    </div>
  );
}
