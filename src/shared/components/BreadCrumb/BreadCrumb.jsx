import { useLocation, Link } from 'react-router-dom';

const Breadcrumb = () => {
  const location = useLocation();
  
  if (location.pathname === '/') return null;

  const pathnames = location.pathname.split('/').filter((x) => x);

  return (

    <nav className="max-w-7xl px-10 py-4 flex items-center gap-2 text-sm text-gray-500">
      <Link to="/" className="hover:text-black">Home</Link>
      
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        
        return (
          <div key={index} className="flex items-center gap-2">
            <span className="text-gray-400">{'>'}</span>
            {last ? (
              <span className="text-black font-medium capitalize">
                {value.replace(/-/g, ' ')}
              </span>
            ) : (
              <span className="capitalize">{value.replace(/-/g, ' ')}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;