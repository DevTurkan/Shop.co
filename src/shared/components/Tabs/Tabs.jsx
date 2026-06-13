import { useState } from "react";

const Tabs = ({ items = [], defaultActiveId }) => {
  if (!items.length) return null;

  const [activeTab, setActiveTab] = useState(defaultActiveId || items[0].id);

  const activeContent = items.find((item) => item.id === activeTab)?.content;

  return (
    <div className="w-full mt-12">
      <div className="flex border-b border-gray-200 text-center mb-8 overflow-x-auto scrollbar-none">
        {items.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 pb-4 text-sm md:text-base transition-all duration-200 cursor-pointer whitespace-nowrap min-w-[100px] md:min-w-[140px]
                ${
                  isActive
                    ? "font-bold text-black border-b-2 border-black" 
                    : "font-medium text-gray-400 hover:text-black" 
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="tab-content transition-all duration-300">
        {activeContent}
      </div>
    </div>
  );
};

export default Tabs;
