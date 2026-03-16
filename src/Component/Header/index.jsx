const Header = () => {
  return (
    <div
      className="text-center text-white py-5"
      style={{ backgroundColor: "#5d7382" }}
    >
      <div className="container">
        <h1 className="display-4 fw-bold">Welcome to GoCart</h1>

        <p className="lead mt-3">
          Explore Unique Fashion.
        </p>

        <hr className="my-4 bg-light" />

        <p>
          "Happiness is not in money, but in shopping." — Marilyn Monroe
        </p>

        <a className="btn btn-light btn-lg mt-3" href="#">
          Shop Now
        </a>
      </div>
    </div>
  );
};

export default Header;