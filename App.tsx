import React, { useState, useCallback } from 'react';
import FeedbackForm from './components/FeedbackForm';
import ThankYou from './components/ThankYou';
import { generateThankYouNote } from './services/geminiService';
import type { FeedbackData } from './types';

const App: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');

  const handleFeedbackSubmit = useCallback(async (data: Omit<FeedbackData, 'feedbackDate'>) => {
    setIsSubmitted(true);
    setIsLoading(true);
    setError(null);
    setCustomerName(data.name || '');
    
    const submissionData: FeedbackData = {
      ...data,
      feedbackDate: new Date(),
    };
    
    // --- Backend Submission to Google Cloud Function ---
    try {
      // This URL now points to your deployed Google Cloud backend.
      await fetch('https://mayna-diamonds-feedback-7262645442.us-west1.run.app', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });
      console.log('Feedback successfully saved to backend.');
    } catch (saveError) {
      // Log the saving error, but don't block the user's experience.
      // The user will still get their thank you message.
      console.error("Failed to save feedback to backend:", saveError);
    }
    // --- End Backend Submission ---

    try {
      const message = await generateThankYouNote(submissionData);
      
      if (!message) {
        throw new Error("Received an empty response from the AI service.");
      }

      setAiMessage(message);
    } catch (err) {
      console.error("Error during AI message generation:", err);
      setError("We're sorry, but we couldn't generate a personalized response at this time. Thank you for your feedback!");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setIsSubmitted(false);
    setIsLoading(false);
    setAiMessage('');
    setError(null);
    setCustomerName('');
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-100 to-neutral-200 flex items-center justify-center py-12 px-4">
      {isSubmitted ? (
        <ThankYou
          isLoading={isLoading}
          message={aiMessage}
          error={error}
          name={customerName}
          onReset={handleReset}
        />
      ) : (
        <FeedbackForm onSubmit={handleFeedbackSubmit} isSubmitting={isLoading} />
      )}
    </main>
  );
};

export default App;
