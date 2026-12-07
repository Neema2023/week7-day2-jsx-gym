import { useState } from "react";
import { Code2, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Image as ImageIcon, Layers3, Lightbulb } from "lucide-react";
import Header from "./components/Header";
import SectionTitle from "./components/SectionTitle";
import ExerciseCard from "./components/ExerciseCard";
import { exercises } from "./data/exercises";
import importedIllustration from "./assets/jsx-gym.svg";

function App() {
  const [completed, setCompleted] = useState([]);
  const [showHtmlAnswer, setShowHtmlAnswer] = useState(false);

  function toggleComplete(id) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  const completionPercent = Math.round((completed.length / exercises.length) * 100);

  return (
    <div className="app-shell">
      <Header />

      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Code2 size={15} /> WEEK 7 · DAY 2</span>
            <h1>JSX <span>Gym</span></h1>
            <p className="hero-description">
              Practice the building blocks of React UI: JSX syntax, JavaScript
              expressions, fragments, attributes, styles, and rendering assets.
            </p>
            <div className="hero-meta">
              <span><BookOpen size={16} /> 10 practical exercises</span>
              <span><CheckCircle2 size={16} /> Track your progress</span>
            </div>
          </div>
          <div className="hero-art">
            <img src={importedIllustration} alt="JSX code illustration" />
          </div>
        </section>

        <section className="progress-panel" aria-label="Exercise progress">
          <div className="progress-top">
            <div>
              <p className="small-label">YOUR PROGRESS</p>
              <h2>{completed.length} of {exercises.length} completed</h2>
            </div>
            <strong>{completionPercent}%</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${completionPercent}%` }} />
          </div>
        </section>

        <section className="learning-section">
          <SectionTitle
            icon={<Lightbulb size={19} />}
            eyebrow="START HERE"
            title="What you will learn"
            description="These are the key rules from the class notes. Keep them in mind as you work through the exercises."
          />
          <div className="concept-grid">
            <article className="concept-card">
              <span className="concept-number">01</span>
              <h3>JSX rules</h3>
              <p>One parent element, closed tags, and React-friendly attribute names.</p>
              <code>className · htmlFor</code>
            </article>
            <article className="concept-card">
              <span className="concept-number">02</span>
              <h3>JavaScript in JSX</h3>
              <p>Use curly braces to insert expressions such as variables and calculations.</p>
              <code>{'{ name }'}</code>
            </article>
            <article className="concept-card">
              <span className="concept-number">03</span>
              <h3>Reusable UI</h3>
              <p>Use components, fragments, lists, and conditional rendering.</p>
              <code>map() · condition ? A : B</code>
            </article>
            <article className="concept-card">
              <span className="concept-number">04</span>
              <h3>Assets & styles</h3>
              <p>Render images from public and imported assets, and use style objects.</p>
              <code>{'style={{ color: "..." }}'}</code>
            </article>
          </div>
        </section>

        <section className="exercises-section">
          <SectionTitle
            icon={<Layers3 size={19} />}
            eyebrow="PRACTICE TIME"
            title="The 10 JSX Gym exercises"
            description="Read each task, try writing the code yourself, then reveal the example solution."
          />
          <div className="exercise-list">
            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                completed={completed.includes(exercise.id)}
                onToggle={() => toggleComplete(exercise.id)}
              />
            ))}
          </div>
        </section>

        <section className="html-section">
          <SectionTitle
            icon={<Code2 size={19} />}
            eyebrow="BONUS ACTIVITY"
            title="Convert HTML into JSX"
            description="Notice how ordinary HTML changes when it is written inside a React component."
          />
          <div className="conversion-grid">
            <div className="code-panel">
              <div className="code-panel-heading"><span className="dot red" /><span className="dot yellow" /><span className="dot green" /> HTML</div>
              <pre><code>{`<div class="profile">
  <h2>Neema</h2>
  <label for="email">Email</label>
  <input id="email" type="email">
  <img src="/images/react-mark.svg">
</div>`}</code></pre>
            </div>
            <div className="code-panel answer-panel">
              <div className="code-panel-heading"><span className="dot green" /> JSX</div>
              <pre><code>{`function Profile() {
  return (
    <div className="profile">
      <h2>Neema</h2>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" />
      <img src="/images/react-mark.svg" alt="React logo" />
    </div>
  );
}`}</code></pre>
            </div>
          </div>
          <button className="text-button" onClick={() => setShowHtmlAnswer((value) => !value)}>
            {showHtmlAnswer ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {showHtmlAnswer ? "Hide explanation" : "Show conversion explanation"}
          </button>
          {showHtmlAnswer && (
            <div className="explanation-box">
              <ul>
                <li><code>class</code> becomes <code>className</code>.</li>
                <li><code>for</code> becomes <code>htmlFor</code>.</li>
                <li>Every JSX element must be closed, including <code>input</code> and <code>img</code>.</li>
                <li>Add meaningful <code>alt</code> text to images for accessibility.</li>
                <li>A component returns one root element, here the outer <code>div</code>.</li>
              </ul>
            </div>
          )}
        </section>

        <section className="asset-demo">
          <div>
            <span className="eyebrow"><ImageIcon size={15} /> IMAGE RENDERING</span>
            <h2>Two ways to load images</h2>
            <p>Both approaches work. Use the method that matches where the image is stored.</p>
          </div>
          <div className="asset-examples">
            <div className="asset-card">
              <img src="/images/react-mark.svg" alt="React logo loaded from public folder" />
              <div><strong>public/ folder</strong><code>src="/images/react-mark.svg"</code></div>
            </div>
            <div className="asset-card">
              <img src={importedIllustration} alt="JSX illustration imported from src assets" />
              <div><strong>src/assets/ folder</strong><code>import image from "./assets/jsx-gym.svg"</code></div>
            </div>
          </div>
        </section>

        <section className="snapshot-note">
          <CheckCircle2 size={22} />
          <div>
            <h3>Remember: React elements are immutable snapshots</h3>
            <p>An element describes what the UI should look like at a particular moment. You do not edit that element directly. When state or props change, React creates and renders an updated description.</p>
          </div>
        </section>

        <footer>
          <p>Week 7 · Day 2 — JSX Syntax & Rendering Elements</p>
          <span>Built for learning React, one concept at a time.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;