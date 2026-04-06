import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";
import { useState } from "react";
const Home = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex sm:h-[450px] flex-col sm:flex-row lg:h-[500px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">
      <div className="sm:hidden w-full p-4 border rounded-lg">
        {/* Button on right */}
        <div className="flex justify-end">
          <button
            onClick={() => setOpen(!open)}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            {open ? "Close Chats" : "Open Chats"}
          </button>
        </div>

        {/* Wrapper for YOUR content */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            open ? "max-h-[500px] mt-4" : "max-h-0"
          }`}
        >
          {/* 👉 YOU PUT YOUR CONTENT HERE (no changes needed inside) */}
          <Sidebar />
        </div>
      </div>

      <div className="hidden sm:block">
        <Sidebar />
      </div>

      <MessageContainer />
    </div>
  );
};
export default Home;
