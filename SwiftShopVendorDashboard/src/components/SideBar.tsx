

const Sidebar = ({ isOpen, toggleSidebar }: { isOpen: boolean, toggleSidebar: () => void }) => {
  return (
    <div className={`fixed inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden transition duration-300 ease-in-out bg-gray-800 text-white w-64 p-4`}>
      <h2 className="text-lg font-semibold mb-4">Navigation</h2>
      {/* Sidebar Links are left*/}
      <button onClick={toggleSidebar} className="mt-4 p-2 bg-red-600 rounded">Close</button>
    </div>
  );
};

export default Sidebar;
