import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackToBlogs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const fromBlogs = location.state?.from === 'blogs';

  const handleClick = (e: React.MouseEvent) => {
    if (fromBlogs) {
      e.preventDefault();
      navigate(-1);
    }
  };

  return (
    <Link to="/blogs" onClick={handleClick} className="btn btn-ghost btn-sm group">
      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
      All posts
    </Link>
  );
};

export default BackToBlogs;
