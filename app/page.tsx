export default function Home() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "Python",
    "Java",
    "SQL",
    "GitHub",
    "Blockchain",
    "AI",
  ];

  const projects = [
    {
      title: "Auto Gear E-Commerce Website",
      description:
        "Built a full-stack car accessories e-commerce website using PHP and MySQL with authentication.",
    },
    {
      title: "AI Apartment Management System",
      description:
        "Developed an AI-powered apartment management system using MongoDB and Node.js.",
    },
    {
      title: "Online Examination System",
      description:
        "Created a secure online exam platform with timer-based tests and automatic result generation.",
    },
    {
      title: "Personal Finance Management App",
      description:
        "Built an application to track income and expenses with monthly reports and analytics.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <section className="max-w-6xl mx-auto">
        {/* HERO SECTION */}

        <h1 className="text-6xl font-bold mb-4 text-cyan-400">
          Raj Nandini Singh
        </h1>

        <p className="text-xl text-gray-300 mb-6">
          Computer Science Engineering Student | Full Stack Developer | AI Enthusiast
        </p>

        <div className="flex gap-4 flex-wrap mb-12">
          <a
            href="mailto:rknandinisingh19052005@gmail.com"
            className="bg-cyan-500 text-black px-5 py-3 rounded-xl font-semibold"
          >
            Contact Me
          </a>

          <a
            href="https://github.com/rajnandini1905"
            target="_blank"
            className="border border-cyan-400 px-5 py-3 rounded-xl"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/raj-nandini-singh-a18937298/"
            target="_blank"
            className="border border-cyan-400 px-5 py-3 rounded-xl"
          >
            LinkedIn
          </a>
        </div>

        {/* ABOUT */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>

          <p className="text-gray-300 text-lg leading-8">
            Passionate Computer Science Engineering student with strong interests
            in Software Development, AI, Blockchain, Cloud Computing, and Full
            Stack Web Development. Experienced in building real-world projects
            and solving problems using modern technologies.
          </p>
        </section>

        {/* SKILLS */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-900 px-5 py-3 rounded-xl border border-gray-700"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">Experience</h2>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-2">
              Tech Volunteer – NGO Technical Support Team
            </h3>

            <p className="text-gray-400 mb-4">
              June 2025 – Present
            </p>

            <p className="text-gray-300 leading-7">
              Responsible for website updates and maintenance to improve user experience.
            </p>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 p-6 rounded-2xl border border-gray-700"
              >
                <h3 className="text-2xl font-semibold text-cyan-400 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-7">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">Achievements</h2>

          <div className="space-y-4 text-gray-300">
            <p>• Represented college in Smart India Hackathon (SIH) 2025.</p>

            <p>
              • Published research paper in IJRMETS 2025 —
              “Interoperability in Healthcare Using Blockchain”.
            </p>

            <p>• Python for Everybody – Coursera</p>

            <p>• SQL for Data Analysis – LinkedIn Learning</p>

            <p>• Data Fundamentals – IBM</p>
          </div>
        </section>

        {/* EDUCATION */}

        <section className="mb-16">
          <h2 className="text-4xl font-bold mb-6">Education</h2>

          <div className="bg-gray-900 p-6 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-semibold mb-2">
              Jain University
            </h3>

            <p className="text-gray-300">
              B.Tech in Computer Science Engineering | CGPA: 9.0/10
            </p>
          </div>
        </section>

        {/* FOOTER */}

        <footer className="border-t border-gray-800 pt-8 text-center text-gray-500">
          © 2026 Raj Nandini Singh. All rights reserved.
        </footer>
      </section>
    </main>
  );
}