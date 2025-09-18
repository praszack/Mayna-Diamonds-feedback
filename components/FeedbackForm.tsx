import React, { useState, useCallback } from 'react';
import type { FeedbackData } from '../types';
import StarRating from './StarRating';
import Logo from './Logo';

interface FeedbackFormProps {
  onSubmit: (data: FeedbackData) => void;
  isSubmitting: boolean;
}

const purchaseOptions: ('Yes' | 'No' | 'Considering')[] = ['Yes', 'No', 'Considering'];
const reasonOptions = ['Service', 'Quality', 'Design', 'Price'];
const jewelTypeOptions = ['Necklace', 'Ear Rings', 'Bangles', 'Nose Pin', 'Mugappu', 'Pendant', 'Ring', 'Bracelets', 'Other Pieces'];

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit, isSubmitting }) => {
  const [data, setData] = useState<Omit<FeedbackData, 'feedbackDate'>>({
    rating: 0,
    purchase: '',
    reason: [],
    jewelTypes: [],
    name: '',
    phone: '',
  });

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleRatingChange = useCallback((rating: number) => {
    setData(prev => ({ ...prev, rating }));
  }, []);

  const handlePurchaseChange = useCallback((option: 'Yes' | 'No' | 'Considering') => {
    setData(prev => ({ ...prev, purchase: option }));
  }, []);

  const handleReasonToggle = useCallback((option: string) => {
    setData(prev => ({
      ...prev,
      reason: prev.reason.includes(option)
        ? prev.reason.filter(r => r !== option)
        : [...prev.reason, option]
    }));
  }, []);

  const handleJewelTypeToggle = useCallback((option: string) => {
    setData(prev => ({
      ...prev,
      jewelTypes: prev.jewelTypes?.includes(option)
        ? prev.jewelTypes.filter(r => r !== option)
        : [...(prev.jewelTypes || []), option]
    }));
  }, []);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (data.rating > 0) {
      onSubmit(data);
    } else {
      alert("Please provide a star rating before submitting.");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-8">
      <div className="bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl shadow-black/10 p-8 sm:p-12">
        <header className="mb-12">
          <Logo />
          <p className="text-center text-stone-600 mt-6 max-w-md mx-auto text-base">
            Thank you for visiting. Your feedback helps us craft even more memorable experiences.
          </p>
        </header>
        
        <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
          <fieldset>
            <legend className="text-2xl font-medium text-stone-700 mb-6 text-center font-['Cormorant_Garamond'] tracking-wider">What did you like the most?</legend>
            <div className="flex justify-center flex-wrap gap-3">
              {reasonOptions.map(option => (
                <button type="button" key={option} onClick={() => handleReasonToggle(option)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-in-out border transform hover:-translate-y-0.5 ${data.reason.includes(option) ? 'bg-stone-800 text-white border-stone-800 shadow-lg' : 'bg-white/40 border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800'}`}>
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-2xl font-medium text-stone-700 mb-6 text-center font-['Cormorant_Garamond'] tracking-wider">Planning to buy your special piece in near future?</legend>
            <div className="flex justify-center flex-wrap gap-3">
              {purchaseOptions.map(option => (
                <button type="button" key={option} onClick={() => handlePurchaseChange(option)} className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ease-in-out border transform hover:-translate-y-0.5 ${data.purchase === option ? 'bg-stone-800 text-white border-stone-800 shadow-lg' : 'bg-white/40 border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800'}`}>
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-2xl font-medium text-stone-700 mb-6 text-center font-['Cormorant_Garamond'] tracking-wider">What type of jewels are you considering?</legend>
            <div className="flex justify-center flex-wrap gap-3">
              {jewelTypeOptions.map(option => (
                <button type="button" key={option} onClick={() => handleJewelTypeToggle(option)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-in-out border transform hover:-translate-y-0.5 ${data.jewelTypes?.includes(option) ? 'bg-stone-800 text-white border-stone-800 shadow-lg' : 'bg-white/40 border-stone-300 text-stone-700 hover:bg-stone-800 hover:text-white hover:border-stone-800'}`}>
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          
          <fieldset>
            <legend className="text-2xl font-medium text-stone-700 mb-6 text-center font-['Cormorant_Garamond'] tracking-wider">How was your experience?</legend>
            <StarRating value={data.rating} onChange={handleRatingChange} />
          </fieldset>

          <fieldset className="border-t border-stone-200/80 pt-10">
            <legend className="text-2xl font-medium text-stone-700 mb-6 text-center font-['Cormorant_Garamond'] tracking-wider">Leave your details for exclusive updates.</legend>
            <div className="space-y-5 max-w-sm mx-auto">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-600 mb-2">Name</label>
                <input type="text" name="name" id="name" value={data.name} onChange={handleChange} className="w-full p-3 bg-white/40 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 placeholder:text-stone-500 text-stone-800" placeholder="Your Name"/>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-600 mb-2">Phone Number</label>
                <input type="tel" name="phone" id="phone" value={data.phone} onChange={handleChange} className="w-full p-3 bg-white/40 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 placeholder:text-stone-500 text-stone-800" placeholder="WhatsApp Number"/>
              </div>
            </div>
          </fieldset>
          
          <div className="pt-4">
            <button type="submit" disabled={isSubmitting || data.rating === 0} className="w-full bg-stone-800 text-white font-semibold py-4 px-6 rounded-xl hover:bg-stone-900 focus:outline-none focus:ring-4 focus:ring-stone-800/40 transition-all duration-300 disabled:bg-stone-400 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Feedback'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;