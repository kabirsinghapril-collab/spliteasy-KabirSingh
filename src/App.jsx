import { useState } from "react";
import Header from "./components/Header.jsx";
import GroupSetup from "./components/GroupSetup.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import BalanceSummary from "./components/BalanceSummary.jsx";
import "./App.css";

function App() {
  const [people, setPeople] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [groupName, setGroupName] = useState("Weekend Getaway");

  const members = people.map((person) => person.name);

  function handleAddMember(name) {
    setPeople((previous) => [
      ...previous,
      { _id: Date.now().toString(), name },
    ]);
    return true;
  }

  function handleRemoveMember(name) {
    const person = people.find((item) => item.name === name);
    if (!person) return;

    setPeople((previous) => previous.filter((item) => item._id !== person._id));

    setExpenses((previous) =>
      previous.filter((expense) => expense.paidBy !== name),
    );
  }

  function handleAddExpense(expense) {
    setExpenses((previous) => [
      { ...expense, _id: Date.now().toString() },
      ...previous,
    ]);
    return true;
  }

  function handleDeleteExpense(id) {
    setExpenses((previous) => previous.filter((expense) => expense._id !== id));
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
      </main>
    </div>
  );
}

export default App;
