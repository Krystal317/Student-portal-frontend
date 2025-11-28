import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to the Feedback System</h1>
      <p>
        <Link to="/register">Go to Register Page</Link>
      </p>
    </div>
  );
}

export default Home;
