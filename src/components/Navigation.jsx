import { MdOutlineHome } from "react-icons/md";
import { MdOutlineStackedLineChart } from "react-icons/md";
import { MdAddCircle } from "react-icons/md";
import { MdOutlineReceipt } from "react-icons/md";
import { MdOutlineCategory } from "react-icons/md";
import { NavLink } from "react-router-dom";

function Navigation({ openModal }) {
  return (
    <nav className='nav'>
      <NavLink to='/' className='nav__btn'>
        <MdOutlineHome className='nav__btn-icon' />
        <p className='nav__btn-title'>Dashboard</p>
      </NavLink>
      <NavLink to='/Statistics' className='nav__btn'>
        <MdOutlineStackedLineChart className='nav__btn-icon' />
        <p className='nav__btn-title'>Statystyki</p>
      </NavLink>
      <button className='nav__add nav__btn' onClick={openModal}>
        <MdAddCircle className='nav__add-icon' />
      </button>
      <NavLink to='/Transactions' className='nav__btn'>
        <MdOutlineReceipt className='nav__btn-icon' />
        <p className='nav__btn-title'>Transakcje</p>
      </NavLink>
      <NavLink to='/Categories' className='nav__btn'>
        <MdOutlineCategory className='nav__btn-icon' />
        <p className='nav__btn-title'>Kategorie</p>
      </NavLink>
    </nav>
  );
}

export default Navigation;
