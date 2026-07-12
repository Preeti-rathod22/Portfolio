export default function Portfolio() {
  const projects = [
  {
    title: "Restaurant Ordering Web Application",
    tech: "HTML, CSS, JavaScript",
    desc: "Responsive restaurant website with authentication forms, cart functionality, reservation page, and structured menu categories.",
    github: " https://github.com/Preeti-rathod22/restaurant-app.git",
    demo: "https://restaurantapp-amber.vercel.app",
  },
  {
    title: "Everything Store – React E-Commerce",
    tech: "ReactJS, Context API, React Hooks",
    desc: "Responsive e-commerce application with routing, reusable components, cart management, and authentication UI.",
    github: "https://github.com/Preeti-rathod22/react-ecommerce.git",
  },
  {
    title: "E-Commerce REST API – Spring Boot",
    tech: "Java, Spring Boot, Spring Security, JWT, Hibernate, JPA, MySQL, Redis, Razorpay API",
    desc: "Secure REST API with JWT authentication, role-based access, product, cart, order management, OTP email verification, and Razorpay payment integration.",
    github: "https://github.com/Preeti-rathod22/springboot-ecommerce-app.git",
    demo: "",
  },
  {
    title: "Student Management System",
    tech: "ReactJS, React Hooks, CSS3, LocalStorage, XLSX",
    desc: "CRUD-based student management application with form validation, localStorage persistence, Excel export, loading states, and responsive UI.",
    github: "https://github.com/preeti-rathod22/student-management-system.git",
    demo: "https://student-management-system-rho-woad.vercel.app",
  },
];
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "ReactJS",
    "Core Java",
    "Advanced Java",
    "JDBC",
    "Hibernate",
    "Servlet",
    "SpringBoot",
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
              Full Stack Java Developer passionate about building scalable web applications using Java, Spring Boot, React, and MySQL.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">

  <a
    href="https://github.com/Preeti-rathod22"
    target="_blank"
    rel="noreferrer"
    className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-2xl transition"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/rathod-preeti"
    target="_blank"
    rel="noreferrer"
    className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition"
  >
    LinkedIn
  </a>

  <a
    href="/Resume.pdf"
    target="_blank"
    className="border border-pink-500 text-pink-400 px-6 py-3 rounded-2xl hover:bg-pink-500 hover:text-white transition"
  >
    Resume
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

        <section className="py-12">
  <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">

    <h2 className="text-3xl font-bold mb-4">
      About Me
    </h2>

    <p className="text-gray-300 leading-8">
      I'm a 2025 Information Science graduate with a passion for building scalable and user-focused web applications. I enjoy turning ideas into real-world solutions by combining robust backend development with intuitive frontend experiences. With hands-on experience in Java, Spring Boot, React, and MySQL, I'm always eager to learn new technologies, solve challenging problems, and grow as a Full Stack Java Developer.
    </p>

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
                <div className="flex gap-4 mt-6">

  {project.demo && (
    <a
      href={project.demo}
      target="_blank"
      rel="noreferrer"
      className="bg-pink-500 hover:bg-pink-600 px-4 py-2 rounded-xl"
    >
      Live Demo
    </a>
  )}

  <a
    href={project.github}
    target="_blank"
    rel="noreferrer"
    className="border border-white px-4 py-2 rounded-xl hover:bg-white hover:text-black"
  >
    GitHub
  </a>

</div>
              </div>
            ))}
          </div>
        </section>

       {/* Contact */}
<section className="py-16 text-center">
  <h2 className="text-4xl font-bold mb-4">
    Let's Connect
  </h2>

  <p className="text-gray-400 mb-10">
    Open to Full Stack Java Developer and Frontend Developer opportunities.
  </p>

  <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
    <div className="flex flex-wrap justify-center gap-5">

      <a
        href="mailto:preetibrathod2211@gmail.com"
        className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl transition"
      >
        📧 Email
      </a>

      <a
        href="https://github.com/Preeti-rathod22"
        target="_blank"
        rel="noreferrer"
        className="border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-xl transition"
      >
        💻 GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/rathod-preeti"
        target="_blank"
        rel="noreferrer"
        className="border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-xl transition"
      >
        💼 LinkedIn
      </a>

      <a
        href="/Resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="border border-pink-500 text-pink-400 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-xl transition"
      >
        📄 Resume
      </a>

    </div>
  </div>
</section>
      </div>
    </div>
  );
}