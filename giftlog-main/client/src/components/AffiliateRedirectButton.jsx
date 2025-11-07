import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import api from '../services/api';

const AffiliateRedirectButton = ({ giftId, redirectLink, platform = 'amazon' }) => {
  const handleClick = async () => {
    try {
      // Track the click
      await api.post('/analytics/track-click', { giftId });
      
      // Redirect to the affiliate link
      window.open(redirectLink, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error tracking click:', error);
      // Still redirect even if tracking fails
      window.open(redirectLink, '_blank', 'noopener,noreferrer');
    }
  };

  const getPlatformName = () => {
    if (redirectLink.includes('amazon')) return 'Amazon';
    if (redirectLink.includes('instagram')) return 'Instagram Shop';
    return platform;
  };

  return (
    <button
      onClick={handleClick}
      className="btn-primary w-full flex items-center justify-center space-x-2"
    >
      <span>Buy on {getPlatformName()}</span>
      <FaExternalLinkAlt />
    </button>
  );
};

export default AffiliateRedirectButton;
