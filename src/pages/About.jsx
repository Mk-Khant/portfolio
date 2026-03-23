export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-20 text-white"
    >
      <div className="max-w-3xl w-full">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8 text-gradient-blue text-center">
          Career Overview
        </h2>

        {/* Content */}
        <p className="text-gray-400 leading-8 space-y-6 text-justify">
          I am writing to express my strong interest in joining your esteemed company as a Software Developer to contribute to your team's success. 
          After obtaining my Bachelor’s degree in Computer Science from a university in Myanmar, I moved to Japan. Regarding my Japanese language proficiency, I have already passed the JLPT N3 and am currently dedicated to my studies to achieve the JLPT N2 level. I am committed to continuous learning to ensure smooth and effective communication within the team during the development process. 
          <br />

          Through my university education, I have built a solid foundation in software development, including Object-Oriented Programming (OOP) and database management. I have a particular passion for backend development and find great fulfillment in deeply understanding how data flows and operates behind the scenes of a system. <br />

          I always strive to write clean, maintainable code and value an analytical approach—constantly questioning "why a specific method works." When encountering new concepts, I am persistent in researching, testing, and refining my work until I achieve a comprehensive understanding. <br />

          Being aware that I am in the early stages of my career, I maintain a humble and proactive attitude: I ask questions directly when I encounter challenges, take diligent notes, and always ensure a thorough follow-up. I believe this sincere and dedicated approach is my greatest strength. <br />

          The Japanese IT industry is a field I have long admired. I hold deep respect for the culture that emphasizes attention to detail and team collaboration, and I am confident that I can grow in the right direction within your company's environment. <br />
          I would appreciate the opportunity to discuss my qualifications with you in an interview. <br />
          Thank you very much for your time and consideration.
        </p>

      </div>
    </section>
  );
}