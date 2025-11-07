import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGifts } from '../store/slices/giftsSlice';
import GiftCard from '../components/GiftCard';
import SearchBar from '../components/SearchBar';

const CategoryPage = () => {
  const { categoryType, categoryValue } = useParams();
  const dispatch = useDispatch();
  const { items: gifts, loading } = useSelector((state) => state.gifts);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const category = `${categoryType}:${categoryValue}`;
    dispatch(fetchGifts({ category, search: searchTerm }));
  }, [dispatch, categoryType, categoryValue, searchTerm]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const formatCategoryTitle = () => {
    return `${categoryValue.charAt(0).toUpperCase() + categoryValue.slice(1)} - ${
      categoryType.charAt(0).toUpperCase() + categoryType.slice(1)
    }`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {formatCategoryTitle()}
          </h1>
          <p className="text-gray-600 mb-6">
            Discover the perfect gifts for this category
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {/* Gifts Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : gifts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gifts.map((gift) => (
              <GiftCard key={gift.giftId} gift={gift} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              No gifts found in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
