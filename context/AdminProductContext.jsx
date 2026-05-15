import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminProductContext = createContext();

// Sample initial products (sesuaikan dengan data produk Royal Snack yang sudah ada)
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Keripik Singkong Original',
    category: 'Keripik',
    price: 15000,
    stock: 50,
    image: 'https://via.placeholder.com/300x300?text=Keripik+Singkong',
    description: 'Keripik singkong renyah dengan rasa original yang gurih.',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Kacang Bawang Pedas',
    category: 'Kacang',
    price: 12000,
    stock: 80,
    image: 'https://via.placeholder.com/300x300?text=Kacang+Bawang',
    description: 'Kacang bawang goreng dengan bumbu pedas spesial.',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Basreng Setan',
    category: 'Basreng',
    price: 10000,
    stock: 100,
    image: 'https://via.placeholder.com/300x300?text=Basreng',
    description: 'Basreng dengan level kepedasan ekstrem.',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: 'Makaroni Goreng Keju',
    category: 'Makaroni',
    price: 8000,
    stock: 120,
    image: 'https://via.placeholder.com/300x300?text=Makaroni',
    description: 'Makaroni goreng renyah dengan taburan keju.',
    status: 'active',
    createdAt: new Date().toISOString(),
  },
];

export function AdminProductProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('royal_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('royal_products', JSON.stringify(INITIAL_PRODUCTS));
    }
  }, []);

  const save = (data) => {
    setProducts(data);
    localStorage.setItem('royal_products', JSON.stringify(data));
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: product.status || 'active',
    };
    const updated = [...products, newProduct];
    save(updated);
    return newProduct;
  };

  const editProduct = (id, updates) => {
    const updated = products.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p);
    save(updated);
  };

  const deleteProduct = (id) => {
    const updated = products.filter(p => p.id !== id);
    save(updated);
  };

  const toggleStatus = (id) => {
    const updated = products.map(p =>
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    );
    save(updated);
  };

  const getStats = () => ({
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    inactive: products.filter(p => p.status === 'inactive').length,
    lowStock: products.filter(p => p.stock < 20).length,
    categories: [...new Set(products.map(p => p.category))].length,
  });

  return (
    <AdminProductContext.Provider value={{
      products, addProduct, editProduct, deleteProduct, toggleStatus, getStats
    }}>
      {children}
    </AdminProductContext.Provider>
  );
}

export function useAdminProducts() {
  return useContext(AdminProductContext);
}
