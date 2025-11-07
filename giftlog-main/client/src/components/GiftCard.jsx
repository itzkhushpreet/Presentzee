import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';
import { toast } from 'react-toastify';

const GiftCard = ({ gift }) => {
  const { user } = useSelector((state) => state.auth);
  const { giftIds } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  const isInWishlist = giftIds.includes(gift.giftId);

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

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

  return (
    <Link to={`/gift/${gift.giftId}`} className="card overflow-hidden group">
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={gift.image_urls?.[0] || 'https://via.placeholder.com/400x300?text=Gift'}
          alt={gift.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          {isInWishlist ? (
            <FaHeart className="text-primary-600" size={20} />
          ) : (
            <FaRegHeart className="text-gray-600" size={20} />
          )}
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {gift.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {gift.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-primary-600 font-bold">
            {gift.price_range || 'View Price'}
          </span>
          <div className="flex flex-wrap gap-1">
            {gift.category_tags?.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GiftCard;
