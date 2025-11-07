import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGifts } from '../store/slices/giftsSlice';
import { fetchUserProfile } from '../store/slices/userSlice';
import GiftCard from '../components/GiftCard';
import SearchBar from '../components/SearchBar';
import { FaGift, FaUsers, FaChartLine, FaHeart, FaUser } from 'react-icons/fa';

const HomePage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { profile } = useSelector((state) => state.user);
  const { items: gifts, loading } = useSelector((state) => state.gifts);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchGifts({ limit: 8 }));
  }, [dispatch]);

  useEffect(() => {
    if (user && user.uid && !profile) {
      dispatch(fetchUserProfile(user.uid));
    }
  }, [dispatch, user, profile]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    dispatch(fetchGifts({ search: term }));
  };

  const categories = [
    {
      name: 'Birthday',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
      link: '/category/occasion/birthday',
    },
    {
      name: 'Anniversary',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400',
      link: '/category/occasion/anniversary',
    },
    {
      name: 'Valentine',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400',
      link: '/category/occasion/valentine',
    },
    {
      name: 'Festival',
      image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=400',
      link: '/category/occasion/festival',
    },
  ];

  const features = [
    {
      icon: <FaGift className="text-4xl text-primary-600" />,
      title: 'Curated Gifts',
      description: 'Discover handpicked gifts for every occasion and person',
    },
    {
      icon: <FaUsers className="text-4xl text-primary-600" />,
      title: 'Creator Community',
      description: 'Support independent creators and artisans',
    },
    {
      icon: <FaChartLine className="text-4xl text-primary-600" />,
      title: 'Monetization',
      description: 'Creators earn through every purchase',
    },
    {
      icon: <FaHeart className="text-4xl text-primary-600" />,
      title: 'Wishlist',
      description: 'Save your favorite gifts for later',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Find the Perfect Gift
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Discover unique gifts curated by creators for every occasion
            </p>
            <div className="mt-8">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section for Logged-in Users */}
      {user && (
        <section className="bg-white py-8 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4">
              <FaUser className="text-2xl text-primary-600" />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Welcome back, {profile?.name || user.displayName || user.email}!
                </h2>
                <p className="text-gray-600">
                  Discover personalized gift recommendations just for you.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Shop by Occasion
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.link}
                className="group relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <h3 className="text-white text-2xl font-bold p-6">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gifts Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Featured Gifts</h2>
            <Link
              to="/category/age/adults"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {gifts.slice(0, 8).map((gift) => (
                <GiftCard key={gift.giftId} gift={gift} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Are you a creator?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join our platform and start earning from your curated gift collections
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Become a Creator
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
