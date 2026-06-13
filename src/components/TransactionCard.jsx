import {
  MdRestaurant,
  MdDirectionsCar,
  MdHome,
  MdMovie,
  MdLocalHospital,
  MdSchool,
  MdMoreHoriz,
} from "react-icons/md";

const categoryIcons = {
  Jedzenie: MdRestaurant,
  Transport: MdDirectionsCar,
  Mieszkanie: MdHome,
  Rozrywka: MdMovie,
  Zdrowie: MdLocalHospital,
  Edukacja: MdSchool,
  Inne: MdMoreHoriz,
};

function TransactionCard({ transaction }) {
  const Icon = categoryIcons[transaction.category] || MdMoreHoriz;

  return (
    <div className='transaction'>
      <div
        className={`transaction__icon transaction__icon--${transaction.category}`}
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
      </div>
    </div>
  );
}

export default TransactionCard;
