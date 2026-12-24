import { useState } from "react";
import { PlusCircle, Receipt } from "lucide-react";

function ExpenseForm({ members = [], onAddExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Derive the selected payer without using useEffect.
  const selectedPayer = members.includes(paidBy) ? paidBy : members[0] || "";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!description.trim()) {
      setError("Please enter an expense description.");
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (Math.round(numericAmount * 100) !== numericAmount * 100) {
      setError("Please enter an amount with at most 2 decimal places.");
      return;
    }

    if (!selectedPayer || !members.includes(selectedPayer)) {
      setError("Please select a valid payer.");
      return;
    }

    if (typeof onAddExpense !== "function") {
      setError("Expense service is unavailable. Please try again.");
      return;
    }

    setSaving(true);

    try {
      const success = await onAddExpense({
        description: description.trim(),
        amount: numericAmount,
        paidBy: selectedPayer,
      });

      if (success) {
        setDescription("");
        setAmount("");
        setPaidBy("");
        setError("");
      } else {
        setError("Could not save the expense. Please try again.");
      }
    } catch (err) {
      console.error("Failed to add expense:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="expense-form-card">
      <div className="section-heading">
        <div className="section-icon">
          <Receipt size={20} />
        </div>

        <div>
          <h2>Add an Expense</h2>
          <p>Record who paid for what.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="description">Expense description</label>
          <input
            id="description"
            type="text"
            placeholder="e.g. Dinner, Hotel, Cab"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={80}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="paidBy">Paid by</label>
          <select
            id="paidBy"
            value={selectedPayer}
            onChange={(e) => setPaidBy(e.target.value)}
            disabled={members.length === 0}
            required
          >
            {members.length === 0 ? (
              <option value="">Add members first</option>
            ) : (
              members.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))
            )}
          </select>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="primary-button submit-expense"
          disabled={members.length < 2 || saving}
        >
          <PlusCircle size={18} />
          {saving ? "Saving..." : "Add Expense"}
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
