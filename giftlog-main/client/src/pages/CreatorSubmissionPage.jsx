import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../config/firebase';
import api from '../services/api';
import { toast } from 'react-toastify';
import { FaUpload, FaPlus, FaTimes } from 'react-icons/fa';

const CreatorSubmissionPage = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price_range: '',
    redirect_link: '',
    category_tags: [],
  });
  const [currentTag, setCurrentTag] = useState('');

  const categoryOptions = [
    'Kids', 'Teens', 'Adults', 'Seniors',
    'Male', 'Female', 'Non-binary',
    'Friends', 'Parents', 'Partner', 'Colleagues',
    'Birthday', 'Anniversary', 'Valentine', 'Festival',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }

    setImages([...images, ...files]);

    // Create previews
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const addTag = (tag) => {
    if (!formData.category_tags.includes(tag)) {
      setFormData({
        ...formData,
        category_tags: [...formData.category_tags, tag],
      });
    }
  };

  const removeTag = (tag) => {
    setFormData({
      ...formData,
      category_tags: formData.category_tags.filter((t) => t !== tag),
    });
  };

  const uploadImages = async () => {
    const uploadPromises = images.map(async (image, index) => {
      const storageRef = ref(storage, `gifts/${user.uid}/${Date.now()}_${index}`);
      await uploadBytes(storageRef, image);
      return getDownloadURL(storageRef);
    });

    return Promise.all(uploadPromises);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }

    if (formData.category_tags.length === 0) {
      toast.error('Please select at least one category');
      return;
    }

    setLoading(true);

    try {
      // Upload images to Firebase Storage
      const imageUrls = await uploadImages();

      // Submit gift data to API
      await api.post('/artist/gifts', {
        ...formData,
        image_urls: imageUrls,
        artist_uid: user.uid,
      });

      toast.success('Gift submitted successfully! Pending approval.');
      navigate('/artist/dashboard');
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to submit gift');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Add New Gift</h1>
        <p className="text-gray-600 mb-8">
          Submit your gift listing for approval
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Gift Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Handmade Ceramic Mug"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="input-field"
              placeholder="Describe your gift..."
            />
          </div>

          {/* Price Range */}
          <div>
            <label htmlFor="price_range" className="block text-sm font-medium text-gray-700 mb-2">
              Price Range *
            </label>
            <input
              type="text"
              id="price_range"
              name="price_range"
              required
              value={formData.price_range}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., $20 - $50"
            />
          </div>

          {/* Redirect Link */}
          <div>
            <label htmlFor="redirect_link" className="block text-sm font-medium text-gray-700 mb-2">
              Product Link * (Amazon, Instagram, etc.)
            </label>
            <input
              type="url"
              id="redirect_link"
              name="redirect_link"
              required
              value={formData.redirect_link}
              onChange={handleChange}
              className="input-field"
              placeholder="https://..."
            />
          </div>

          {/* Category Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categories * (Select at least one)
            </label>
            <div className="flex flex-wrap gap-2 mb-4">
              {categoryOptions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => addTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    formData.category_tags.includes(tag)
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {formData.category_tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600">Selected:</span>
                {formData.category_tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium flex items-center space-x-2"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-primary-900"
                    >
                      <FaTimes size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Images * (Max 5)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative">
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                  >
                    <FaTimes size={12} />
                  </button>
                </div>
              ))}
              {images.length < 5 && (
                <label className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center cursor-pointer hover:border-primary-500 transition-colors">
                  <div className="text-center">
                    <FaUpload className="text-2xl text-gray-400 mx-auto mb-2" />
                    <span className="text-sm text-gray-600">Add Image</span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? 'Submitting...' : 'Submit for Approval'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/artist/dashboard')}
              className="btn-outline flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatorSubmissionPage;
