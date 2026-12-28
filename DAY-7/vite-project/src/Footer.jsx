export default function Footer(){
  return(
    <div className="flex flex-col items-center justify-between gap-4 bg-slate-800 px-8 py-6 text-sm text-slate-300 sm:flex-row">
    <p>© 2026 MyBrand. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#privacy" className="hover:text-white">Privacy</a>
        <a href="#terms" className="hover:text-white">Terms</a>
        <a href="#contact" className="hover:text-white">Contact</a>
      </div>
    </div>
  );
}