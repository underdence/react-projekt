import { MdWallet } from "react-icons/md";

function SummaryCards({ balance, totalIncome, totalExpenses }) {
  return (
    <div className='cards'>
      <div className='cards__item cards__balance'>
        <span>Saldo</span>
        <h2>{balance} zł</h2>
        <MdWallet className='icon' size={32} />
      </div>

      <div className='cards__item cards__income'>
        <span>Przychody</span>
        <h2>{totalIncome} zł</h2>
      </div>

      <div className='cards__item cards__expenses'>
        <span>Wydatki</span>
        <h2>{totalExpenses} zł</h2>
      </div>
    </div>
  );
}

export default SummaryCards;
