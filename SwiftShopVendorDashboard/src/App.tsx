import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './components/NavBar';
import Sidebar from './components/SideBar';
import StatTile from './components/StatTile';
import { Package, AlertTriangle, DollarSign, Menu } from 'lucide-react';
import ProductListingPage from './components/ProductListingPage';

interface Product {
  id: number;
  price: number;
  stock: number;
}

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchAllProducts = async () => {
      const response = await axios.get('https://dummyjson.com/products');
      setProducts(response.data.products);
    };
    fetchAllProducts();
  }, []);

  const totalProducts = products.length;

  const lowStockAlerts = products.filter(
    (p) => p.stock > 0 && p.stock < 5
  ).length;

  const totalInventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Mobile Menu Button */}
      <button onClick={toggleSidebar} className="p-4 md:hidden">
        <Menu className="h-6 w-6" />
      </button>

      <main className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6">Vendor Dashboard</h1>

        {/* Stat Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatTile
            title="Total Products"
            value={totalProducts.toString()}
            icon={<Package className="h-6 w-6" />}
          />
          <StatTile
            title="Low Stock Alert"
            value={lowStockAlerts.toString()}
            icon={<AlertTriangle className="h-6 w-6" />}
          />
          <StatTile
            title="Total Inventory Value"
            value={`$${totalInventoryValue.toFixed(2)}`}
            icon={<DollarSign className="h-6 w-6" />}
          />
        </div>

        <ProductListingPage />
      </main>
    </div>
  );
};

export default App;