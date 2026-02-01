import { Link } from 'react-router-dom';

const Contact = () => {
    return (
        <div>
            <h1>Contact Page</h1>
            <p>Get in touch with us!</p>
            <p>Email: contact@example.com</p>
            <p>Phone: (123) 456-7890</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
};

export default Contact;