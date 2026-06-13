import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  CgShoppingCart,
  CgProfile,
  CgSearch,
  CgMenu,
  CgClose,
  CgChevronDown,
} from "react-icons/cg";
import { searchProducts } from "@/shared/services/api/product.api";
import { useCart } from "@/shared/providers/cartContext/useCart";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { cartItems } = useCart();

  const totalItems =
    cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;


  const navigate = useNavigate();
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);

    const searchTimer = setTimeout(async () => {
      try {
        const response = await searchProducts(searchQuery);

        if (response && response.data.products) {
          setSearchResults(response.data.products);
        
        } else {
          setSearchResults([]);
        }
      } catch (error) {
        console.error(error);
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(searchTimer);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target))
        setIsSearchOpen(false);
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setIsDropdownOpen(false);
      if (menuRef.current && !menuRef.current.contains(event.target))
        setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim() !== "") {
      navigate(`/search?q=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchResults([]);
      setSearchQuery("");
    }
  };

  const productClick = (id, title) => {
    const targetUrl = `/shop/detail?id=${id}&product=${title}`;

    navigate(targetUrl);

    setSearchQuery("");
    setSearchResults([]);
    setIsSearchOpen(false);

    if (window.location.pathname.includes("shop/detail")) {
      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  };

  return (
    <nav className="w-full relative bg-white border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-4 md:gap-6 py-6 px-4">
        <div className="md:hidden" ref={menuRef}>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <CgClose size={24} /> : <CgMenu size={24} />}
          </button>

          <ul
            className={`${isMenuOpen ? "flex" : "hidden"} flex-col absolute top-20 left-0 w-full bg-white p-6 gap-6 shadow-lg z-50`}
          >
            <li className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 w-full font-medium"
              >
                Shop <CgChevronDown size={16} />
              </button>
              {isDropdownOpen && (
                <ul className="pl-4 pt-2 flex flex-col gap-2 border-l ml-2">
                  <li>
                    <NavLink
                      to="/shop/men"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                    >
                      Men
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/shop/women"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                    >
                      Women
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/shop/kids"
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsMenuOpen(false);
                      }}
                    >
                      Kids
                    </NavLink>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <NavLink to="/onsale" onClick={() => setIsMenuOpen(false)}>
                On Sale
              </NavLink>
            </li>
            <li>
              <NavLink to="/newarrivals" onClick={() => setIsMenuOpen(false)}>
                New Arrivals
              </NavLink>
            </li>
            <li>
              <NavLink to="/brands" onClick={() => setIsMenuOpen(false)}>
                Brands
              </NavLink>
            </li>
          </ul>
        </div>

        <Link to="/">
          <p className="text-2xl md:text-3xl font-extrabold shrink-0">
            SHOP.CO
          </p>
        </Link>

        <ul className="hidden md:flex gap-6 items-center">
          <li className="relative" ref={dropdownRef}>
            <div className="flex items-center gap-1">
              <NavLink to="/shop" className="hover:text-gray-600 transition">
                Shop
              </NavLink>

              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="hover:text-gray-600 transition"
              >
                <CgChevronDown
                  size={16}
                  className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {isDropdownOpen && (
              <ul className="absolute top-8 left-0 bg-white border shadow-xl rounded-lg py-2 w-40 z-50">
                <li>
                  <NavLink
                    to="/shop/men"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Men
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/shop/women"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Women
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/shop/kids"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Kids
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          <li>
            <NavLink to="/onsale" className="hover:text-gray-600 transition">
              On Sale
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/newarrivals"
              className="hover:text-gray-600 transition"
            >
              New Arrivals
            </NavLink>
          </li>
          <li>
            <NavLink to="/brands" className="hover:text-gray-600 transition">
              Brands
            </NavLink>
          </li>
        </ul>

        <div
          className="grow flex md:relative static justify-end md:justify-start items-center gap-4"
          ref={searchRef}
        >
          <button
            className="md:hidden"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            {isSearchOpen ? <CgClose size={24} /> : <CgSearch size={24} />}
          </button>

          <form
            onSubmit={handleSearch}
            className={`${isSearchOpen ? "flex" : "hidden"} md:mt-0 mt-2 md:flex absolute md:static top-20 left-4 right-4 md:w-full gap-3 px-4 py-3 bg-gray-100 rounded-full z-40`}
          >
            <CgSearch size={24} className="text-gray-400 shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Product name..."
              className="w-full bg-transparent outline-none text-gray-700"
            />
          </form>

          {searchQuery.trim().length > 0 && (
            <div className="absolute top-[140px] md:top-14 left-4 right-4 md:left-0 md:w-full bg-white border border-gray-200 rounded-2xl shadow-2xl max-h-[380px] overflow-y-auto z-50">
              {isLoading ? (
                <div className="p-4 text-center text-gray-400 text-sm animate-pulse">
                  Searching...
                </div>
              ) : searchResults.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => productClick(product.id, product.title)}
                      className="flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer transition"
                    >
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-12 h-12 object-cover rounded-lg border bg-gray-50 shrink-0"
                      />
                      <div className="flex flex-col">
                        <h4 className="text-sm font-semibold text-blue-950 line-clamp-1">
                          {product.title}
                        </h4>
                        <span className="text-sm font-bold text-red-600">
                          ${product.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-gray-500 text-sm font-medium">
                  Product not found
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-4 items-center">
          <button
            onClick={() => navigate("/cart")}
            className="relative p-1 hover:opacity-70 transition-opacity cursor-pointer"
          >
            <CgShoppingCart size={24} className="text-black" />

            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white shadow-sm">
                {totalItems}
              </span>
            )}
          </button>

          <CgProfile size={24} className="cursor-pointer" />
        </div>
      </div>
    </nav>
  );
};

export default Header;
