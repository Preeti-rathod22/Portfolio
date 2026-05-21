export default function Portfolio() {
  const projects = [
    {
      title: "Restaurant Ordering Web Application",
      tech: "HTML, CSS, JavaScript",
      desc: "Responsive restaurant website with authentication forms, cart functionality, reservation page, and structured menu categories.",
    },
    {
      title: "Everything Store – React E-Commerce",
      tech: "ReactJS, Context API, React Hooks",
      desc: "Responsive e-commerce application with routing, reusable components, cart management, and authentication UI.",
    },
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "ReactJS",
    "Java",
    "MySQL",
    "REST APIs",
    "Git",
    "Responsive Design",
    " UI & UX Design",
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 font-sans">
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-10 items-center py-10">
          <div>
            <p className="text-pink-400 text-lg mb-2">
              Full Stack Developer
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Hi, I'm <span className="text-pink-400">Preeti Rathod</span>
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-8">
              Passionate frontend and full stack developer focused on building
              responsive and user-friendly web applications.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="https://github.com/Preeti-rathod22"
                className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-2xl transition"
              >
                GitHub
              </a>

              <a
               href="https://www.linkedin.com/in/preeti-rathod-1b50282b6"
                className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-800">
            <h2 className="text-2xl font-semibold mb-6">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-zinc-800 px-4 py-2 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-16">
          <h2 className="text-4xl font-bold mb-10">Projects</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-semibold mb-3 text-pink-400">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 mb-4">
                  {project.tech}
                </p>

                <p className="text-gray-300 leading-7">
                  {project.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Let's Connect
          </h2>

          <p className="text-gray-400 mb-8">
            Open to frontend and full stack development opportunities.
          </p>

          <a
            href="mailto:preetibrathod2211@gmail.com"
            className="bg-pink-500 hover:bg-pink-600 px-8 py-4 rounded-2xl inline-block transition"
          >
            Contact Me
          </a>
        </section>
      </div>
    </div>
  );
}