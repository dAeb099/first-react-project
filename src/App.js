import "./App.css";

const App = () => {
  return (
    <main>
      <section className="top container">
        <p>just a top div</p>
      </section>
      <section className="hero container">
        <h1 className="hero__title">Just my first React App!</h1>
        <p className="hero__desc">finally i learnt smth</p>
        <button className="hero__btn">
          <a
            href="https://react.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn!
          </a>
        </button>
      </section>
    </main>
  );
};

export default App;
