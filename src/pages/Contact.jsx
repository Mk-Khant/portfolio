export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-20 py-28">
      <div className="max-w-3xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Get In Touch
        </h2>

        {/* Subtitle */}
        <p className="text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed">
          Whether you are looking to build a new product, collaborate on a project,
          or just say hello, I am always open to a conversation.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">

          {/* Email */}
          <a
            href="mailto:khant22km@gmail.com"
            className="group flex items-center gap-4 border border-white/10 rounded-xl p-5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/30 transition duration-300"
          >
            <div className="p-2 rounded-md bg-white/5 group-hover:bg-white/10 transition">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M3 6h18v12H3z" />
                <path d="M3 6l9 7 9-7" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-white text-sm">khant22km@gmail.com</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Mk-Khant"
            target="_blank"
            className="group flex items-center gap-4 border border-white/10 rounded-xl p-5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/30 transition duration-300"
          >
            <div className="p-2 rounded-md bg-white/5 group-hover:bg-white/10 transition">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0.5C5.65 0.5 0.5 5.65 0.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.56v-2.02c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.18.91-.25 1.88-.38 2.85-.38.97 0 1.94.13 2.85.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.57.23 2.73.11 3.02.73.8 1.18 1.83 1.18 3.08 0 4.4-2.69 5.37-5.25 5.65.41.35.77 1.03.77 2.08v3.08c0 .31.21.67.79.56A10.51 10.51 0 0023.5 12C23.5 5.65 18.35 0.5 12 0.5z"/>
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">GitHub</p>
              <p className="text-white text-sm">Mk-Khant</p>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/yourname"
            target="_blank"
            className="group flex items-center gap-4 border border-white/10 rounded-xl p-5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/30 transition duration-300"
          >
            <div className="p-2 rounded-md bg-white/5 group-hover:bg-white/10 transition">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.66-1.85 3.42-1.85 3.65 0 4.32 2.4 4.32 5.52v6.22zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.11 20.45H3.57V9h3.54v11.45z"/>
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">LinkedIn</p>
              <p className="text-white text-sm">yourname</p>
            </div>
          </a>

          {/* Line */}
          <a
            href="https://line.me/ti/p/gdwDtz8a3S"
            target="_blank"
            className="group flex items-center gap-4 border border-white/10 rounded-xl p-5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/30 transition duration-300"
          >
            <div className="p-2 rounded-md bg-white/5 group-hover:bg-white/10 transition">
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 4.48 0 10c0 4.93 4.02 9.04 9.44 9.87.37.08.87.24 1 .54.11.27.07.7.03.98l-.15.94c-.05.28-.22 1.1.96.6 1.18-.5 6.36-3.75 8.68-6.42C21.64 14.45 24 12.37 24 10 24 4.48 18.63 0 12 0z"/>
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Line</p>
              <p className="text-white text-sm">Chat me</p>
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}