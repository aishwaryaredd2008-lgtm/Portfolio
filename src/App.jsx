import "./App.css";

function Header() {
  return (
    <header className="header">
      <div>
        <h1>Aishwarya Reddy</h1>
        <h3>UG Student | Web Development Learner</h3>
        <p>Passionate about building beautiful web pages.</p>
      </div>
    </header>
  );
}

function About() {
  return (
    <section>
      <h2>About Me</h2>
      <p>
        I am a <b>B.Tech Computer Science</b> student learning HTML, CSS,
        JavaScript and React.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section>
      <h2>Skills</h2>
      <div className="grid">
        <div>HTML</div>
        <div>CSS</div>
        <div>JavaScript</div>
        <div>React</div>
      </div>
    </section>
  );
}

function EducationTable() {
  return (
    <section>
      <h2>Education</h2>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>College</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>B.Tech CSE</td>
            <td>KL University</td>
            <td>2025 - 2029</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <ul>
        <li>Student Portfolio Website</li>
        <li>Login Form using HTML and CSS</li>
        <li>React Feedback Form</li>
      </ul>
    </section>
  );
}

function FeedbackForm() {
  return (
    <section>
      <h2>Feedback Form</h2>
      <form>
        <input type="text" placeholder="Enter your name" />
        <input type="email" placeholder="Enter your email" />
        <textarea placeholder="Write your feedback"></textarea>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

function App() {
  return (
    <div className="container">
      <Header />

      <nav>
        <a href="#">About</a>
        <a href="#">Skills</a>
        <a href="#">Education</a>
        <a href="#">Projects</a>
        <a href="#">Feedback</a>
      </nav>

      <About />
      <Skills />
      <EducationTable />
      <Projects />
      <FeedbackForm />

      <footer>
        <p>© 2026 Aishwarya | Student Portfolio</p>
      </footer>
    </div>
  );
}

export default App;