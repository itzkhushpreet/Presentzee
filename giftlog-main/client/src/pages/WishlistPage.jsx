import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWishlist } from '../store/slices/wishlistSlice';
import GiftCard from '../components/GiftCard';
import api from '../services/api';
import { FaHeart } from 'react-icons/fa';

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { giftIds, loading } = useSelector((state) => state.wishlist);
  const [gifts, setGifts] = useState([]);
  const [loadingGifts, setLoadingGifts] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(fetchWishlist(user.uid));
    }
  }, [dispatch, user]);

  useEffect(() => {
    const fetchGiftDetails = async () => {
      if (giftIds.length === 0) {
        setGifts([]);
        return;
      }

      setLoadingGifts(true);
      try {
        const giftPromises = giftIds.map((id) => api.get(`/gifts/${id}`));
        const responses = await Promise.all(giftPromises);
        setGifts(responses.map((res) => res.data));
      } catch (error) {
        console.error('Error fetching gift details:', error);
      } finally {
        setLoadingGifts(false);
      }
    };

    fetchGiftDetails();
  }, [giftIds]);

  if (loading || loadingGifts) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-8">
          <FaHeart className="text-3xl text-primary-600" />
          <h1 className="text-4xl font-bold text-gray-900">My Wishlist</h1>
        </div>

        {gifts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Start adding gifts you love to your wishlist
            </p>
            <a href="/" className="btn-primary inline-block">
              Explore Gifts
            </a>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {gifts.length} {gifts.length === 1 ? 'item' : 'items'} saved
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {gifts.map((gift) => (
                <GiftCard key={gift.giftId} gift={gift} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
