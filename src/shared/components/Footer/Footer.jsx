import { CgMail } from "react-icons/cg";
import { FaFacebook, FaGithub,  FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import { VisaIcon } from "@/assets/icons";
import { MastercardIcon } from "@/assets/icons";
import { PaypalIcon } from "@/assets/icons";
import { ApplePayIcon } from "@/assets/icons";
import { GooglePayIcon } from "@/assets/icons";



 const Footer = () => {

    const paymentMethods = [
    { name: 'Visa', icon: VisaIcon },
    { name: 'Mastercard', icon: MastercardIcon },
    { name: 'PayPal', icon: PaypalIcon },
    { name: 'ApplePay', icon: ApplePayIcon },
    { name: 'GooglePay', icon: GooglePayIcon },
  ];

  
  return (
    <div className="bg-gray-200 pt-10 pb-10 mt-50">
      <div className=" -mt-40 mx-4 md:mx-auto max-w-6xl bg-black rounded-3xl p-8 md:p-16 flex flex-col md:flex-row justify-between items-center gap-8 z-10 relative">
        <h2 className="text-white text-3xl md:text-4xl font-extrabold max-w-sm leading-tight text-center md:text-left">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <form className="flex flex-col gap-3.5 w-full md:w-auto">
          <div className="flex items-center w-full md:w-80 gap-3 px-4 py-3 bg-white rounded-full">
            <CgMail size={24} className="text-gray-400" />
            <input 
              type="email" 
              placeholder="Enter email address" 
              className="w-full bg-transparent outline-none" 
            />
          </div>
          <button className="w-full md:w-80 px-4 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition">
            Subscribe to Newsletter
          </button>
        </form>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-16 grid grid-cols-2 md:grid-cols-5 gap-12">
        <div className="col-span-2 md:col-span-1">
            <Link to="/">
              <h1 className="text-3xl font-extrabold mb-4">SHOP.CO</h1>
            </Link>
          <p className="text-gray-500 mb-6 text-sm">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
        <div className="flex gap-4"> 
            <FaTwitter size={24} />
            <FaFacebook size={24} />
            <FaInstagram size={24} />
            <FaGithub size={24} />


        </div>
        </div>

        {[
          { title: "COMPANY", links: ["About", "Features", "Works", "Career"] },
          { title: "HELP", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
          { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
          { title: "RESOURCES", links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] }
        ].map((section, idx) => (
          <div key={idx}>
            <h4 className="font-bold mb-6 tracking-widest text-sm">{section.title}</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              {section.links.map((link) => <li key={link} className="hover:text-black cursor-pointer">{link}</li>)}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="max-w-6xl border-t border-gray-400 mx-auto px-6 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-500">Shop.co © 2000-2023, All Rights Reserved</p>
         <div className="flex gap-3 mt-4 md:mt-0">
  {paymentMethods.map((method) => {
    const IconComponent = method.icon; 
    return (
      <div key={method.name} >
        <IconComponent className=" w-auto" /> 
      </div>
    );
  })}
</div>
      </div>
    </div>
  );
};

export default Footer;

