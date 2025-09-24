export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md sticky top-0 z-50 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-green-400">Cosmic AI Hub</h1>
        <div className="flex gap-6 text-lg">
          <a href="#home" className="hover:text-green-300">Home</a>
          <a href="#features" className="hover:text-green-300">Features</a>
          <a href="#projects" className="hover:text-green-300">Projects</a>
          <a href="#contact" className="hover:text-green-300">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="flex flex-col justify-center items-center h-screen text-center">
        <div className="animate-bulb text-6xl mb-6">💡</div>
        <h2 className="text-5xl md:text-6xl font-extrabold flicker">
          Malik Mubashar Hassan Nissona
        </h2>
        <p className="mt-4 text-gray-300 text-lg max-w-xl">
          Welcome to my VIP glowing portfolio website 🚀
        </p>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-8 bg-black/70">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Fast Performance", "Modern Design", "Interactive Animations"].map((feature, i) => (
            <div key={i} className="p-6 border border-green-400 rounded-xl shadow-lg hover:shadow-green-400/50 transition">
              <h3 className="text-2xl font-semibold">{feature}</h3>
              <p className="mt-3 text-gray-300">Experience the power of {feature.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["AI Dashboard", "Cosmic Website", "VIP Portfolio"].map((project, i) => (
            <div key={i} className="p-6 rounded-xl bg-gradient-to-tr from-gray-800 to-black border border-green-500 hover:scale-105 hover:shadow-green-400/70 transition">
              <h3 className="text-2xl font-semibold mb-2">{project}</h3>
              <p className="text-gray-300">A glowing and interactive {project.toLowerCase()} project.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 bg-black/80">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-400">Contact Me</h2>
        <div className="flex flex-col items-center gap-6">
          <a
            href="mailto:hassanmubashar101@gmail.com"
            className="px-8 py-3 bg-green-500 text-black font-semibold rounded-full shadow-lg hover:bg-green-400 transition"
          >
            📧 hassanmubashar101@gmail.com
          </a>
          <a
            href="https://wa.me/923472750600"
            target="_blank"
            className="px-8 py-3 bg-green-500 text-black font-semibold rounded-full shadow-lg hover:bg-green-400 transition"
          >
            💬 WhatsApp: 0347-2750600
          </a>
        </div>
      </section>
    </main>
  );
}
