import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHelpRequest } from "../../services/beneficiaryService";

export default function CreateRequest() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    requestType: "",
    description: "",
    quantity: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    if (!form.requestType) return "Request type is required";
    if (!form.description.trim()) return "Description is required";
    if (!form.quantity || Number(form.quantity) <= 0)
      return "Valid quantity is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await createHelpRequest({
        requestType: form.requestType,
        description: form.description.trim(),
        quantity: Number(form.quantity),
      });

      alert("✅ Help request created successfully!");

      // ✅ FIX: This route actually exists in your router
      navigate("/beneficiary");
    } catch (err) {
      setError(err?.message || "Failed to create request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
            New Help Request
          </h1>
          <p className="text-gray-600">
            Fill out the details to request assistance
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* REQUEST TYPE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Request Type *
            </label>
            <select
              name="requestType"
              value={form.requestType}
              onChange={handleChange}
              className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200"
              required
            >
              <option value="">Select a category</option>
              <option value="FOOD">🍚 Food Supplies</option>
              <option value="CLOTHES">👕 Clothing</option>
              <option value="MEDICINE">💊 Medical Aid</option>
              <option value="EDUCATION">📚 Education</option>
              <option value="OTHER">📦 Other Needs</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Description *
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Describe your specific needs in detail..."
              className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg resize-vertical focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200"
              required
            />
          </div>

          {/* QUANTITY */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Quantity *
            </label>
            <input
              type="number"
              min="1"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 text-lg focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all duration-200"
              required
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-linear-to-r from-green-500 to-green-600 text-white py-4 px-8 rounded-xl text-lg font-semibold hover:from-green-600 hover:to-green-700 focus:ring-4 focus:ring-green-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate("/beneficiary")}
              className="flex-1 bg-linear-to-r from-gray-200 to-gray-300 text-gray-800 py-4 px-8 rounded-xl text-lg font-semibold hover:from-gray-300 hover:to-gray-400 focus:ring-4 focus:ring-gray-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
