import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div>
            <h1>About Page</h1>
            <p>This is the about page of our application.</p>
            <p>We're using React Router DOM for navigation.</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
};

export default About;