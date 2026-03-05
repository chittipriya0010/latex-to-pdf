import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/signin');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">
                    <span className="brand-icon">ΤeΧ</span>
                    <span className="brand-name">OverleafClone</span>
                </Link>
            </div>

            <div className="navbar-actions">
                {user ? (
                    <>
                        <span className="user-greeting">Welcome, {user.name}</span>
                        <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/signin" className="btn btn-ghost">Sign In</Link>
                        <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
