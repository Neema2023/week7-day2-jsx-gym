import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Code2 } from "lucide-react";

function ExerciseCard({ exercise, completed, onToggle }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <article className={`exercise-card ${completed ? "is-complete" : ""}`}>
      <div className="exercise-main">
        <div className="exercise-index">{String(exercise.id).padStart(2, "0")}</div>
        <div className="exercise-content">
          <div className="exercise-heading">
            <h3>{exercise.title}</h3>
            <span className="exercise-topic">{exercise.topic}</span>
          </div>
          <p>{exercise.task}</p>
          <div className="exercise-actions">
            <button className="text-button" onClick={() => setShowAnswer((value) => !value)}>
              <Code2 size={16} />
              {showAnswer ? "Hide example" : "View example"}
              {showAnswer ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
            <button className={`complete-button ${completed ? "done" : ""}`} onClick={onToggle}>
              <Check size={15} /> {completed ? "Completed" : "Mark complete"}
            </button>
          </div>
          {showAnswer && (
            <div className="answer-wrap">
              <p className="answer-label">EXAMPLE SOLUTION</p>
              <pre><code>{exercise.answer}</code></pre>
              <p className="answer-explanation">{exercise.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default ExerciseCard;