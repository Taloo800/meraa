import React, { useState, useMemo } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Search, ChefHat, Sparkles, X, Menu, Home, User } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, RecipeState } from './types';
import { suggestRecipe } from './services/geminiService';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Gemini State
  const [recipe, setRecipe] = useState<string>('');
  const [recipeState, setRecipeState] = useState<RecipeState>('idle');

  // Filter Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Cart Calculations
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  // Handlers
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      });
    });
  };

  const handleGenerateRecipe = async () => {
    if (cart.length === 0) return;
    setRecipeState('loading');
    setRecipe('');
    
    const ingredients = cart.map(item => item.name);
    const result = await suggestRecipe(ingredients);
    
    setRecipe(result);
    setRecipeState('success');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0 relative overflow-hidden">
      
      {/* Navbar Mobile/Desktop */}
      <header className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-100 p-2 rounded-xl text-brand-600">
              <Menu size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-800">السوق الذكي</h1>
          </div>
          
          <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart className="text-gray-600" size={26} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                {cartCount}
              </span>
            )}
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="max-w-4xl mx-auto px-4 pb-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="ابحث عن منتج..." 
              className="w-full bg-gray-100 border-none rounded-2xl py-3 pr-10 pl-4 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-3.5 text-gray-400" size={20} />
          </div>
        </div>
      </header>

      {/* Categories Horizontal Scroll */}
      <div className="max-w-4xl mx-auto px-4 py-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-