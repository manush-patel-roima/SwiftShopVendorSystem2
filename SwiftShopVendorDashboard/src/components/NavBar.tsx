import ThemeToggleButton from './ThemeToggleButton.tsx';
import '../index.css';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 text-white hidden md:block">
      <div className="container flex justify-between items-center">
        <h1 className="text-xl font-bold dark:text-teal-400">Vendor Portal</h1>
        {/* Navigation Links are left*/}
        <p className='text-xl font-bold '>Cart</p>
        <ThemeToggleButton/>
      </div>
    </nav>
  );
};

export default Navbar;
