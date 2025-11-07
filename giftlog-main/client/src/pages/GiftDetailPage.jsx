import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGiftById } from '../store/slices/giftsSlice';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';
import AffiliateRedirectButton from '../components/AffiliateRedirectButton';
import { FaHeart, FaRegHeart, FaUser, FaTag } from 'react-icons/fa';
import { toast } from 'react-toastify';

const GiftDetailPage = () => {
  const { giftId } = useParams();
  const dispatch = useDispatch();
  const { currentGift: gift, loading } = useSelector((state) => state.gifts);
  const { user } = useSelector((state) => state.auth);
  const { giftIds } = useSelector((state) => state.wishlist);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    dispatch(fetchGiftById(giftId));
  }, [dispatch, giftId]);

  const isInWishlist = gift && giftIds.includes(gift.giftId);

  const handleWishlistToggle = async () => {
    if (!user) {
      toast.info('Please login to add to wishlist');
      return;
    }

    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlist({ userId: user.uid, giftId: gift.giftId })).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlist({ userId: user.uid, giftId: gift.giftId })).unwrap();
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Error updating wishlist');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!gift) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">Gift not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <div className="mb-4">
                <img
                  src={gift.image_urls?.[selectedImage] || 'https://via.placeholder.com/600x400?text=Gift'}
                  alt={gift.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              {gift.image_urls && gift.image_urls.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {gift.image_urls.map((url, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`border-2 rounded-lg overflow-hidden ${
                        selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`${gift.title} ${index + 1}`}
                        className="w-full h-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {gift.title}
              </h1>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-primary-600">
                  {gift.price_range}
                </span>
                <button
                  onClick={handleWishlistToggle}
                  className="p-3 border-2 border-gray-300 rounded-full hover:border-primary-600 transition-colors"
                >
                  {isInWishlist ? (
                    <FaHeart className="text-primary-600" size={24} />
                  ) : (
                    <FaRegHeart className="text-gray-600" size={24} />
                  )}
                </button>
              </div>

              <div className="prose max-w-none mb-6">
                <p className="text-gray-700">{gift.description}</p>
              </div>

              {/* Category Tags */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <FaTag className="mr-2" />
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {gift.category_tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Creator Info */}
              {gift.artist_name && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <FaUser className="mr-2" />
                    Listed by
                  </h3>
                  <p className="text-gray-900 font-medium">{gift.artist_name}</p>
                </div>
              )}

              {/* Buy Button */}
              {gift.redirect_link && (
                <div className="mt-8">
                  <AffiliateRedirectButton
                    giftId={gift.giftId}
                    redirectLink={gift.redirect_link}
                  />
                </div>
              )}

              {/* Additional Info */}
              <div className="mt-6 text-sm text-gray-500">
                <p>
                  Note: You will be redirected to the seller's platform to complete your purchase.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Gifts Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">You might also like</h2>
          <div className="text-gray-500">
            <p>Similar gifts will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftDetailPage;
