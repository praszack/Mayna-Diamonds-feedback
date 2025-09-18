import React from 'react';

interface ThankYouProps {
  isLoading: boolean;
  message: string;
  error: string | null;
  name?: string;
  onReset: () => void;
}

const ThankYou: React.FC<ThankYouProps> = ({ isLoading, message, error, name, onReset }) => {
  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-8 flex items-center justify-center min-h-[500px]">
      <div className="w-full bg-white rounded-3xl border border-gray-200/50 shadow-2xl shadow-black/10 p-8 sm:p-12 text-center">
        {isLoading ? (
          <div className="mt-10">
            <div className="flex justify-center items-center">
              <svg className="animate-spin h-8 w-8 text-stone-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <p className="text-stone-600 mt-4 font-medium tracking-wide">Crafting your personal thank you...</p>
          </div>
        ) : error ? (
           <div className="mt-10 space-y-6">
             <h2 className="text-3xl font-semibold text-red-900 font-['Cormorant_Garamond']">An Error Occurred</h2>
             <div className="text-red-800 bg-red-50/70 p-6 rounded-xl border border-red-200">
               <p className="leading-relaxed">{error}</p>
             </div>
             <p className="text-sm text-stone-500 pt-2">
               We still value your input. Thank you for taking the time to share your thoughts.
             </p>
             <button
                onClick={onReset}
                className="mt-6 bg-stone-800 text-white font-semibold py-3 px-8 rounded-full hover:bg-stone-900 focus:outline-none focus:ring-4 focus:ring-stone-800/40 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                Submit Another Feedback
              </button>
           </div>
        ) : (
          <>
            <h2 className="text-5xl font-['Cormorant_Garamond'] font-medium text-gray-800">
              Thank You!
            </h2>
            <p className="text-amber-600 text-xs font-semibold tracking-[0.2em] uppercase mt-3 mb-8">
              YOUR FEEDBACK IS A GEM
            </p>

            <div className="bg-stone-50/70 border-l-4 border-amber-500 rounded-r-lg p-6 text-left my-8">
              {name && <p className="text-stone-700 mb-4">Dear {name},</p>}
              <p className="text-stone-600 leading-relaxed">{message}</p>
            </div>

            <button
              onClick={onReset}
              className="bg-stone-800 text-white font-semibold py-3 px-8 rounded-full hover:bg-stone-900 focus:outline-none focus:ring-4 focus:ring-stone-800/40 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
            >
              Submit Another Feedback
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ThankYou;