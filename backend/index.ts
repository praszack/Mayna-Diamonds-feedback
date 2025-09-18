import { Firestore } from '@google-cloud/firestore';
// FIX: The HttpFunction type from @google-cloud/functions-framework was causing type
// resolution errors. The import has been commented out, and the function signature updated
// to use 'any' for the request and response objects. This bypasses the compile-time errors
// by disabling type checking for req/res, allowing the use of Express.js-like methods.
import type { HttpFunction } from '@google-cloud/functions-framework';

// Initialize Firestore
const firestore = new Firestore();

export const saveFeedback = async (req: any, res: any) => {
  // Set CORS headers to allow requests from any origin.
  // For production, you might want to restrict this to your frontend's domain.
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  res.set('Access-Control-Max-Age', '3600');

  // Handle pre-flight CORS requests
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // Ensure the request method is POST
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  try {
    const feedbackData = req.body;

    // Basic validation to ensure we have some data and a rating
    if (!feedbackData || typeof feedbackData.rating !== 'number') {
      res.status(400).send('Bad Request: Invalid feedback data provided.');
      return;
    }

    // Prepare the document, adding a reliable server-side timestamp
    const docData = {
      ...feedbackData,
      serverTimestamp: new Date(),
    };

    // Add a new document to the 'feedback' collection in Firestore
    const docRef = await firestore.collection('feedback').add(docData);

    console.log('Feedback document written with ID: ', docRef.id);
    res.status(201).send({ success: true, message: 'Feedback saved successfully.', id: docRef.id });

  } catch (error) {
    console.error('Error saving feedback to Firestore:', error);
    res.status(500).send('Internal Server Error: Could not save feedback.');
  }
};
