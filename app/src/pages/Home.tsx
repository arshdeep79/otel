import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to our React Router application!</p>
            <p>This is the home page of our application.</p>
            <Link to="/about">Learn more about us</Link>
        </div>
    );
};

export default Home;