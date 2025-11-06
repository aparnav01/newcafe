import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { db, auth, googleProvider } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { signInWithPopup } from "firebase/auth";

const WriteReview = () => {
  const [user, setUser] = useState(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔑 Google Sign-In function
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const loggedUser = result.user;
      setUser({
        name: loggedUser.displayName,
        email: loggedUser.email,
        photo: loggedUser.photoURL,
      });
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      alert("Failed to sign in. Please try again.");
    }
  };

  // 🔥 Firestore submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !rating || !message) return;

    setLoading(true);
    try {
      await addDoc(collection(db, "reviews"), {
        name: user.name,
        email: user.email,
        photo: user.photo, // ✅ Real Gmail profile picture
        rating,
        message,
        createdAt: new Date(),
      });

      setSubmitted(true);
      setRating(0);
      setMessage("");
    } catch (error) {
      console.error("Error adding review:", error);
      alert("Failed to submit review. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gray-100 py-10 px-4 sm:px-6 flex flex-col items-center min-h-screen">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-5 mt-28">
        <h2 className="text-2xl font-bold text-[#101A24] text-center mb-4">
          Write a Review
        </h2>

        {!submitted ? (
          <>
            {!user ? (
              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Sign in with Google to write a review
                </p>
                <button
                  onClick={handleGoogleLogin}
                  className="bg-[#EA6D27] hover:bg-[#101A24] text-white px-5 py-2 rounded-lg font-semibold transition"
                >
                  Sign in with Google
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-col items-center mb-4">
                  <img
                    src={user.photo}
                    alt={user.name}
                    className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"
                  />
                  <h3 className="font-semibold mt-2">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>

                <div className="flex justify-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(i + 1)}
                      onMouseEnter={() => setHover(i + 1)}
                      onMouseLeave={() => setHover(null)}
                    >
                      <FaStar
                        size={24}
                        className={`${
                          i + 1 <= (hover || rating)
                            ? "text-[#EA6D27]"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <textarea
                  placeholder="Write your review..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 resize-none"
                  rows="4"
                  required
                ></textarea>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#EA6D27] hover:bg-[#101A24] text-white font-semibold py-2 rounded-lg transition"
                >
                  {loading ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}
          </>
        ) : (
          <div className="text-center space-y-3 px-2">
            <h3 className="text-xl font-semibold text-[#101A24]">
              Thank you for your review! 🧡
            </h3>
            <p className="text-gray-600 text-sm">
              Your feedback has been successfully submitted.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-2 bg-[#EA6D27] hover:bg-[#101A24] text-white px-5 py-2 rounded-lg font-semibold text-sm"
            >
              Write Another Review
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default WriteReview;
