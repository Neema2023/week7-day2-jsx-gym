export const exercises = [
  {
    id: 1,
    title: "Create a JSX greeting",
    topic: "JSX basics",
    task: "Create a component that displays a heading saying Hello, React! and a paragraph introducing JSX.",
    answer: `function Greeting() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>JSX helps us describe user interfaces.</p>
    </div>
  );
}`,
    explanation: "The component returns JSX. Both elements are placed inside one parent div."
  },
  {
    id: 2,
    title: "Use a Fragment",
    topic: "Fragments",
    task: "Return a heading and a paragraph without adding an extra div to the DOM.",
    answer: `function Intro() {
  return (
    <>
      <h2>About me</h2>
      <p>I am learning React.</p>
    </>
  );
}`,
    explanation: "The short Fragment syntax <>...</> groups sibling elements without creating an extra HTML element."
  },
  {
    id: 3,
    title: "Fix JSX attributes",
    topic: "JSX rules",
    task: "Create a label connected to an input. Use the correct JSX attribute names.",
    answer: `function EmailField() {
  return (
    <div className="field">
      <label htmlFor="email">Email address</label>
      <input id="email" type="email" />
    </div>
  );
}`,
    explanation: "Use className instead of class and htmlFor instead of for. JSX uses camelCase for many DOM properties."
  },
  {
    id: 4,
    title: "Embed JavaScript expressions",
    topic: "Curly braces",
    task: "Show a student's name and calculate the total of two marks inside JSX.",
    answer: `function StudentResult() {
  const name = "Neema";
  const total = 75 + 18;

  return (
    <section>
      <h2>{name}</h2>
      <p>Total marks: {total}</p>
    </section>
  );
}`,
    explanation: "Curly braces let JSX evaluate JavaScript expressions such as variables and arithmetic."
  },
  {
    id: 5,
    title: "Render conditionally",
    topic: "Conditional rendering",
    task: "Display 'Welcome back!' when isLoggedIn is true; otherwise display 'Please sign in.'",
    answer: `function WelcomeMessage() {
  const isLoggedIn = true;

  return (
    <p>
      {isLoggedIn ? "Welcome back!" : "Please sign in."}
    </p>
  );
}`,
    explanation: "A ternary expression is valid inside JSX braces. A regular if statement is a statement, so place it outside the returned JSX."
  },
  {
    id: 6,
    title: "Render a list",
    topic: "Lists and keys",
    task: "Use map() to display a list of three programming languages. Give every item a stable key.",
    answer: `function Languages() {
  const languages = ["JavaScript", "Java", "Python"];

  return (
    <ul>
      {languages.map((language) => (
        <li key={language}>{language}</li>
      ))}
    </ul>
  );
}`,
    explanation: "map() returns a new array of JSX elements. A key helps React identify each item when the list changes."
  },
  {
    id: 7,
    title: "Write an inline style object",
    topic: "Styles",
    task: "Create a heading with a dark blue text color and a font size of 28 pixels.",
    answer: `function StyledHeading() {
  const headingStyle = {
    color: "#173b70",
    fontSize: "28px",
  };

  return <h2 style={headingStyle}>Learning JSX styles</h2>;
}`,
    explanation: "The style prop receives a JavaScript object. CSS property names use camelCase, and values that need units are strings."
  },
  {
    id: 8,
    title: "Render from public/",
    topic: "Public assets",
    task: "Display the React logo stored at public/images/react-mark.svg.",
    answer: `function PublicImage() {
  return (
    <img
      src="/images/react-mark.svg"
      alt="React logo"
      width="100"
    />
  );
}`,
    explanation: "Files in public are referenced from the root URL. Do not include the word public in the URL."
  },
  {
    id: 9,
    title: "Import from src/assets/",
    topic: "Imported assets",
    task: "Import an image file from src/assets and use it as an image source.",
    answer: `import illustration from "./assets/jsx-gym.svg";

function AssetImage() {
  return (
    <img src={illustration} alt="JSX illustration" />
  );
}`,
    explanation: "Importing an asset lets the build tool process it and provide the final URL."
  },
  {
    id: 10,
    title: "Convert HTML to JSX",
    topic: "HTML conversion",
    task: "Convert a div with class, a label with for, and an input into valid JSX. Close every tag.",
    answer: `function ContactForm() {
  return (
    <div className="contact-form">
      <label htmlFor="phone">Phone</label>
      <input id="phone" type="tel" />
    </div>
  );
}`,
    explanation: "Remember className, htmlFor, one root element, and explicit closing for input and other JSX elements."
  }
];