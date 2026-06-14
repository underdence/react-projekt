import TransactionCard from "../components/TransactionCard";
import TransactionForm from "../components/TransactionForm";
import { useState } from "react";
import Modal from "../components/Modal";
import "../assets/styles/pages/transactions.scss";

function Transactions({
  filteredTransactions,
  categories,
  deleteTransaction,
  updateTransaction,
}) {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editType, setEditType] = useState("expense");
  const [editCategory, setEditCategory] = useState("Jedzenie");
  const [editDate, setEditDate] = useState("");

  const handleOpenEdit = (transaction) => {
    setSelectedTransaction(transaction);

    setEditTitle(transaction.title);
    setEditAmount(transaction.amount);
    setEditType(transaction.type);
    setEditCategory(transaction.category);
    setEditDate(transaction.date);

    setIsEditModalOpen(true);
  };

  const handleUpdateTransaction = () => {
    updateTransaction(selectedTransaction.id, {
      title: editTitle,
      amount: Number(editAmount),
      type: editType,
      category: editCategory,
      date: editDate,
    });

    setSelectedTransaction(null);
    setIsEditModalOpen(false);
  };

  return (
    <div className='transactions-list'>
      {filteredTransactions.length === 0 ? (
        <p>Brak transakcji w tym miesiącu.</p>
      ) : (
        filteredTransactions.map((transaction) => (
          <TransactionCard
            showActions
            key={transaction.id}
            transaction={transaction}
            categories={categories}
            onEditTransaction={handleOpenEdit}
            deleteTransaction={deleteTransaction}
          />
        ))
      )}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        isEditing={true}
      >
        <TransactionForm
          title={editTitle}
          amount={editAmount}
          type={editType}
          category={editCategory}
          categories={categories}
          date={editDate}
          setTitle={setEditTitle}
          setAmount={setEditAmount}
          setType={setEditType}
          setCategory={setEditCategory}
          setDate={setEditDate}
          addTransaction={handleUpdateTransaction}
          isEditing={true}
        />
      </Modal>
    </div>
  );
}

export default Transactions;
