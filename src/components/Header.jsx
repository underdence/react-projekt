function Header({ selectedMonth, setSelectedMonth }) {
  return (
    <header className='header'>
      <h1 className='header__title'>Dashboard</h1>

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
