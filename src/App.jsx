import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import GroupSetup from "./components/GroupSetup.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import BalanceSummary from "./components/BalanceSummary.jsx";

import {
  getPeople,
  addPerson,
  deletePerson,
  getExpenses,
  addExpense,
  deleteExpense,
} from "./api.js";

import "./App.css";

function App() {
  const [people, setPeople] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [groupName, setGroupName] = useState("Weekend Getaway");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const members = people.map((person) => person.name);

  // Load people and expenses from MongoDB when app starts
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [peopleResponse, expensesResponse] = await Promise.all([
          getPeople(),
          getExpenses(),
        ]);

        if (isMounted) {
          setPeople(peopleResponse.data);
          setExpenses(expensesResponse.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to connect to the server. Please check your backend.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Add person through backend
  async function handleAddMember(name) {
    try {
      const response = await addPerson(name);

      setPeople((previous) => [...previous, response.data]);
      setError("");

      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add member.");
      return false;
    }
  }

  // Delete person through backend
  async function handleRemoveMember(name) {
    const person = people.find((item) => item.name === name);

    if (!person) return false;

    try {
      await deletePerson(person._id);

      setPeople((previous) =>
        previous.filter((item) => item._id !== person._id),
      );

      setExpenses((previous) =>
        previous.filter((expense) => expense.paidBy !== name),
      );

      setError("");
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to remove member.");
      return false;
    }
  }

  // Add expense through backend
  async function handleAddExpense(expense) {
    try {
      const response = await addExpense(expense);

      setExpenses((previous) => [response.data, ...previous]);

      setError("");
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save expense.");
      return false;
    }
  }

  // Delete expense through backend
  async function handleDeleteExpense(id) {
    try {
      await deleteExpense(id);

      setExpenses((previous) =>
        previous.filter((expense) => expense._id !== id),
      );

      setError("");
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete expense.");
      return false;
    }
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR EXPENSE DASHBOARD</p>
            <h1>Expenses, without the awkwardness.</h1>
            <p className="subtitle">
              Keep track of shared expenses and settle up with ease.
            </p>
          </div>
        </section>

        {loading && (
          <p className="loading-message">Loading your group and expenses...</p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        {!loading && (
          <>
            <GroupSetup
              members={members}
              groupName={groupName}
              setGroupName={setGroupName}
              onAddMember={handleAddMember}
              onRemoveMember={handleRemoveMember}
            />

            <div className="expense-layout">
              <ExpenseForm members={members} onAddExpense={handleAddExpense} />

              <ExpenseList
                expenses={expenses}
                onDeleteExpense={handleDeleteExpense}
              />
            </div>

            <BalanceSummary members={members} expenses={expenses} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
