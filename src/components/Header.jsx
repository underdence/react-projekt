import { useLocation } from "react-router-dom";

function Header({ selectedMonth, setSelectedMonth }) {
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/transactions": "Transakcje",
    "/categories": "Kategorie",
    "/statistics": "Statystyki",
  };

  const pageTitle = pageTitles[location.pathname];
  return (
    <header className='header'>
      <h1 className='header__title'>{pageTitle}</h1>

      <input
        className='header__month'
        type='month'
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
      />
    </header>
  );
}

export default Header;
