import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome } from 'react-icons/fi';

const NotFound = () => {
    return (
        <div style={{
            height: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: '1.5rem',
            color: 'var(--text-primary)'
        }}>
            <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--error)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <FiAlertTriangle size={40} />
            </div>

            <div>
                <h1 style={{ fontSize: '3rem', margin: 0, fontWeight: 800, background: 'linear-gradient(to right, #ef4444, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>404</h1>
                <h2 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>Page Not Found</h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
                    The page you are looking for doesn't exist or has been moved.
                </p>
            </div>

            <Link to="/" className="btn btn-primary">
                <FiHome size={18} /> Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
