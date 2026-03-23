export default function Skills() {
  const skills = [
    {
      title: "Backend",
      items: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JPA / Hibernate",
        "REST API",
      ],
    },
    {
      title: "Frontend",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Thymeleaf",
      ],
    },
    {
      title: "Database",
      items: ["MySQL", "PostgreSQL", "MongoDB"],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-20 text-white"
    >
      {/* Heading */}
      <h2 className="text-4xl font-bold mb-16 text-center">
        🚀 <span className="text-gradient-blue">Tech Stack</span>
      </h2>

      {/* Cards Container */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl w-full">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="
              border border-gray-700
              rounded-2xl
              p-6
              text-center
              transition duration-300
              hover:-translate-y-2
              hover:border-blue-500
            "
          >
            {/* Category */}
            <h3 className="text-xl font-semibold mb-4 text-blue-400">
              {skill.title}
            </h3>

            {/* Items */}
            <ul className="space-y-2 text-gray-300 list-disc list-inside text-left">
              {skill.items.map((item, i) => (
                <li key={i} className="hover:text-white transition">
                   {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}