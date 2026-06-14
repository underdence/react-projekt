import { iconMap } from "../data/iconMap";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";

function TransactionCard({
  transaction,
  categories = [],
  showActions,
  deleteTransaction,
  onEditTransaction,
}) {
  const categoryData = categories.find(
    (category) => category.name === transaction.category,
  );

  const Icon = iconMap[categoryData?.icon] || iconMap.other;
  const color = categoryData?.color || "#64748b";

  return (
    <div className='transaction'>
      <div
        className={`transaction__icon transaction__icon--${transaction.category}`}
        style={{ backgroundColor: `${color}` }}
      >
        <Icon />
      </div>
      <div className='transaction__info'>
        <h3>{transaction.title}</h3>
        <p>{transaction.date}</p>
      </div>

      <div className='transaction__amount'>
        <span
          className={`transaction__amount--value transaction__amount--${transaction.type}`}
        >
          {transaction.type === "income" ? "+" : "-"}
          {transaction.amount} zł
        </span>
        {showActions ? (
          <div className='transaction__amount-btns'>
            <button
              className='transaction__amount-btns--button transaction__amount-btns--edit'
              onClick={() => onEditTransaction(transaction)}
            >
              <MdEdit />
            </button>
            <button
              className='transaction__amount-btns--button transaction__amount-btns--delete'
              onClick={() => deleteTransaction(transaction.id)}
            >
              <MdDelete />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default TransactionCard;
