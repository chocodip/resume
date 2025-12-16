import React from "react";
import "./App.css";

function CvJobItem(props) {
  return (
    <div className="cv-job-item">
      <div className="cv-job-year">{props.year}</div>
      <div className="cv-job-details">
        <h4 className="cv-job-title">{props.title}</h4>
        <div className="cv-job-company">{props.company}</div>
        <ul>
          <li>{props.task1}</li>
          {props.task2 && <li>{props.task2}</li>}
          {props.task3 && <li>{props.task3}</li>}
          {props.task4 && <li>{props.task4}</li>}
        </ul>
      </div>
    </div>
  );
}

function CvSidebar() {
  return (
    <div className="cv-sidebar">
      <div className="cv-photo">
        <img
          src="https://scontent.fcrk1-2.fna.fbcdn.net/v/t39.30808-1/496003200_122122283360729676_2905430427412927117_n.jpg?stp=dst-jpg_s100x100_tt6&_nc_cat=108&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFAI2jJOXLgy2BAtxD6CWASjOdpVqbCX-uM52lWpsJf63YiJ9XsiTOT-IZMWIu43h_WdFGMV6YviSJxfIJZduOT&_nc_ohc=rtuNlOhWrxAQ7kNvwHK2g6z&_nc_oc=AdlmKxwWD_L0CLk9UI4cBW9T4srjnqkuamZIhJUZEYq8OolH7xlLskqV4axQHLEkPrw&_nc_zt=24&_nc_ht=scontent.fcrk1-2.fna&_nc_gid=VD7lQ3bQ4ez-drIXVwtGqw&oh=00_AfkgGnP3ifv8Ab5x16yTP0O3WCcZB-Qh_1wy-AjE0k8-Gw&oe=69474AF2"
          alt="profile"
        />
      </div>

      <h1 className="cv-name">Ian Paulo Venasquez</h1>

      <div className="cv-card">
        <div className="cv-card-header">Contact</div>
        <div className="cv-card-body cv-contact">
          <p className="cv-label">Address</p>
          <p className="cv-text">Santa Ana, Rizal Avenue 1117, Pampanga Philippines</p>

          <p className="cv-label">Phone</p>
          <p className="cv-text">0926-333-5485</p>

          <p className="cv-label">E-mail</p>
          <p className="cv-text">ipmvenasquez.student@ua.edu.ph</p>
        </div>
      </div>

      <div className="cv-card">
        <div className="cv-card-header">Skills</div>
        <div className="cv-card-body">
          <ul>
            <li>CCNA: Introduction to Networks – Cisco Networking Academy</li>
            <li>Skilled in Graphic Design, Photography, and Video Editing</li>
            <li>
              Experienced in Digital Marketing, IT Troubleshooting, and
              Networking
            </li>
            <li>
              Proficient in Critical Thinking, Communication, and Project
              Management
            </li>
            <li>
              Strong foundation in Computer Literacy with Creativity and
              Leadership
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CvMain() {
  return (
    <div className="cv-main">
      {/* ✅ Summary Section */}
      <section className="cv-summary">
        <p>
          Adaptable IT student with foundational experience in computer systems, troubleshooting, and basic networking. Familiar with hardware and software support and common digital tools. Possesses strong communication, teamwork, and problem-solving skills, with a willingness to learn and grow in a professional IT environment.
        </p>
      </section>

      {/* ✅ Education Section */}
      <section className="cv-section">
        <div className="cv-section-header">
          <h2 className="cv-section-title">Education</h2>
        </div>

        <div className="cv-entry">
          <div className="cv-entry-left"></div>
          <div className="cv-entry-right">
            <h3 className="cv-degree">
              University Of Assumption / BS in Information Technology
            </h3>
            <p className="cv-school">
              2024 - Present, Del Pilar, Unisite Subdivision, San Fernando City,
              2000, Pampanga
            </p>
          </div>
        </div>

       
      </section>

   {/* ✅ Experience Section */}
<section className="cv-section">
  <div className="cv-section-header">
    <h2 className="cv-section-title">Experience</h2>
  </div>

  <CvJobItem
    year="2024 – Present"
    title="IT Student"
    company="Academic Learning and Practice"
    task1="Learning fundamental concepts in computer systems, networking, and troubleshooting."
    task2="Applying basic IT skills through school activities and hands-on exercises."
  />

  <CvJobItem
    year="2023 – 2024"
    title="Academic Projects"
    company="School-Based Activities"
    task1="Participated in group projects involving documentation, presentations, and basic system concepts."
    task2="Developed teamwork, communication, and problem-solving skills through academic tasks."
  />

  <CvJobItem
    year="2022 – 2023"
    title="IT Fundamentals Training"
    company="Classroom and Laboratory Learning"
    task1="Gained introductory knowledge in computer hardware, software, and operating systems."
    task2="Practiced basic troubleshooting and proper use of computer applications."
  />
</section>
    </div>
  );
}

export default function App() {
  return (
    <div className="cv-wrapper">
      <CvSidebar />
      <CvMain />
    </div>
  );
}
