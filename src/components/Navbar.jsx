export default function Navbar() {
  return (
    <div className="flex justify-center pt-6 sticky top-0 z-50">
      <div className="flex items-center justify-between w-[90%] md:w-[70%] px-6 py-4 rounded-full border border-gray-800 bg-[#0f172a]/70 backdrop-blur">

        <a href="#home" ><h1 className="text-lg font-bold text-white">
  Mk<span className="text-gradient-blue">.Dev</span>
</h1></a>

        <nav className="flex gap-6 text-sm text-gray-400">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>

      </div>
    </div>
  );
}