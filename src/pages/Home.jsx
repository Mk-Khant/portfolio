import profile from "../assets/profile.jpg";

export default function Home() {
  return (
    <section id="home" className="px-6 md:px-20 flex justify-between items-center">

      {/* LEFT TEXT */}
      <div className="max-w-xl">
        <p className="text-gray-400 mb-4">Available for Web Development</p>

        <h1 className="text-5xl font-bold mb-6">
  Hi, I'm <br />
  <span className="text-gradient-blue">Min Khant Kyaw</span>
</h1>

        <p className="text-gray-400 mb-8">
          A passionate Full Stack Developer crafting modern web apps with clean UI.
        </p>

        <div className="flex gap-4">
          <a href="#projects" className="px-6 py-3 bg-white text-black rounded-full">
            See My Work
          </a>

          <a href="#contact" className="px-6 py-3 border border-gray-600 rounded-full">
            Let's Talk
          </a>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex justify-center">
  <div className="relative group">



    {/* IMAGE */}
   <div className="flex justify-center">
  <div className="group">

    <img
      src={profile}
      className="
        w-96 h-96
        object-cover
        rounded-full
        border border-gray-700

        transition duration-300
        group-hover:-translate-y-3
        group-hover:scale-105
        active:scale-95
      "
    />

  </div>
</div>

  </div>
</div>

    </section>
  );
}