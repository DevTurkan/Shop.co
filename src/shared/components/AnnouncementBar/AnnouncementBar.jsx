import { useState } from 'react';
import { CgClose } from "react-icons/cg";

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-black text-white text-sm py-2 text-center relative z-50">
      <p>
        Sign up and get 20% off to your first order. 
        <a href="#" className="underline font-bold">Sign Up Now</a>
      </p>
      
      <button 
        onClick={() => setIsVisible(false)} 
        className="absolute cursor-pointer right-4 md:right-10 top-1/2 -translate-y-1/2 hover:text-gray-300 transition"
      >
        <CgClose size={20} />
      </button>
    </div>
  );
};
export default AnnouncementBar;