import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../api/axios";
import {  CheckCircle
  } from "lucide-react";
const EventFeedback = ({ eventId, existingRating, onSubmitted }) => {
  const [rating, setRating] = useState(existingRating || 0);
  const [submitting, setSubmitting] = useState(false);

  const submitFeedback = async () => {
    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/event/feedback", {
        eventId,
        rating,
      });
      toast.success("Feedback submitted");
      onSubmitted(rating);
    } catch (err) {
      toast.error(err.response?.data || "Feedback failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-4 border-t pt-3">
      <p className="text-sm font-semibold mb-2">Rate this event</p>

      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            onClick={() => setRating(i)}
            disabled={existingRating}
            className={`text-2xl ${
              i <= rating ? "text-yellow-400" : "text-gray-300"
            }`}
          >
            ★
          </button>
        ))}
      </div>

      {!existingRating && (
        <button
          onClick={submitFeedback}
          disabled={submitting}
          className="px-4 py-1 bg-blue-600 text-white rounded-lg text-sm"
        >
          Submit Feedback
        </button>
      )}

      {existingRating && (
        <p className="text-green-600 text-sm font-medium flex items-center gap-2">
          <CheckCircle className="h-5 w-5"/> Feedback submitted
        </p>
      )}
    </div>
  );
};

export default EventFeedback;
