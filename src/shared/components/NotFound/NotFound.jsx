import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-12 select-none">
      <h1 className="font-extrabold text-[80px] md:text-[120px] leading-none tracking-tighter text-black">
        404
      </h1>

      <h2 className="font-extrabold text-2xl md:text-4xl tracking-tight text-black mt-2 uppercase">
        Page Not Found
      </h2>

      <p className="text-gray-500 text-sm md:text-base max-w-[460px] mt-4 font-normal leading-relaxed">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 w-full sm:w-auto">
        <button
          onClick={() => navigate("/")}
          className="w-full sm:w-auto bg-black text-white rounded-full px-8 py-3.5 font-medium text-sm md:text-base cursor-pointer text-center"
        >
          Go to Home
        </button>

        <button
          onClick={() => navigate(-1)}
          className="w-full sm:w-auto bg-transparent text-black border border-gray-200 rounded-full px-8 py-3.5 font-medium text-sm md:text-base cursor-pointer text-center"
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
