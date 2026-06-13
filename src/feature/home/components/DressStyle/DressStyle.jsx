import casualImg from "@/assets/images/home/casual_style.png"
import formalImg from "@/assets/images/home/formal_style.png"
import partyImg from "@/assets/images/home/party_style.png"
import gymImg from "@/assets/images/home/gym_style.png"
import { Link } from 'react-router-dom'; 



const styles = [
  { name: "Casual", img: casualImg, span: "col-span-1", path: "/casual" },
  { name: "Formal", img: formalImg, span: "col-span-2", path: "/formal" },
  { name: "Party", img: partyImg, span: "col-span-2", path: "/party" },
  { name: "Gym", img: gymImg, span: "col-span-1", path: "/gym" },
];

 const DressStyle = () => {
  return (
    <section className="bg-gray-100 py-12 rounded-[40px] max-w-7xl mx-auto my-10 px-6">
      <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-10">
        BROWSE BY DRESS STYLE
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5">
        {styles.map((style, index) => (
          <div 
            key={index} 
            className={`relative rounded-[20px] my-3 md:my-0 overflow-hidden h-72.25 ${style.span}`}
          >
            <img 
              src={style.img} 
              alt={style.name} 
              className="w-full h-full object-cover"
            />
            <span className="absolute top-6 left-6 text-2xl md:text-4xl font-bold">
              {style.name}
            </span>
            <Link to={style.path} className="absolute inset-0 z-10" />
          </div>
        ))}
      </div>
    </section>
  );
};
export default DressStyle