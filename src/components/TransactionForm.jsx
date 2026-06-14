import Select from "react-select";
import { iconMap } from "../data/iconMap";
import { MdArrowUpward } from "react-icons/md";
import { MdArrowDownward } from "react-icons/md";
import { useEffect, useMemo } from "react";

function TransactionForm({
  title,
  amount,
  type,
  category,
  setTitle,
  setAmount,
  setType,
  setCategory,
  date,
  setDate,
  addTransaction,
  categories,
  isEditing,
}) {
  const filteredCategories = useMemo(() => {
    return categories.filter((item) => item.type === type);
  }, [categories, type]);

  const categoryOptions = filteredCategories.map((categoryItem) => ({
    value: categoryItem.name,
    label: categoryItem.name,
    icon: categoryItem.icon,
    color: categoryItem.color,
  }));

  useEffect(() => {
    const categoryExists = filteredCategories.some(
      (item) => item.name === category,
    );

    if (!categoryExists && filteredCategories[0]) {
      setCategory(filteredCategories[0].name);
    }
  }, [type, filteredCategories, category, setCategory]);

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: "48px",
      borderRadius: "12px",
      borderColor: state.isFocused ? "#6c4df6" : "#e2e8f0",
      boxShadow: state.isFocused
        ? "0 0 0 3px rgba(108, 77, 246, 0.15)"
        : "none",
      cursor: "pointer",
    }),

    option: (base, state) => ({
      ...base,
      display: "flex",
      alignItems: "center",
      minHeight: "42px",
      backgroundColor: state.isSelected
        ? "#6c4df6"
        : state.isFocused
          ? "#f1f5f9"
          : "white",
      color: state.isSelected ? "white" : "#0f172a",
      cursor: "pointer",
    }),

    menu: (base) => ({
      ...base,
      borderRadius: "12px",
      overflow: "hidden",
      zIndex: 9999,
    }),

    menuList: (base) => ({
      ...base,
      maxHeight: "168px",
    }),

    singleValue: (base) => ({
      ...base,
      color: "#0f172a",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
    }),

    valueContainer: (base) => ({
      ...base,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }),
  };

  return (
    <div className='form'>
      <div className='type-switch'>
        <button
          type='button'
          className={
            type === "expense"
              ? "type-switch__button type-switch__button-expense active"
              : "type-switch__button type-switch__button-expense"
          }
          onClick={() => setType("expense")}
        >
          <MdArrowDownward className='type-switch__button-icon type-switch__button-icon--expense' />
          Wydatek
        </button>

        <button
          type='button'
          className={
            type === "income"
              ? "type-switch__button type-switch__button-income active"
              : "type-switch__button type-switch__button-income"
          }
          onClick={() => setType("income")}
        >
          <MdArrowUpward className='type-switch__button-icon type-switch__button-icon--income' />
          Przychód
        </button>
      </div>
      <label className='form__label'>Tytuł</label>
      <input
        type='text'
        placeholder='Nazwa transakcji'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label className='form__label'>Kwota</label>
      <input
        type='number'
        placeholder='Kwota'
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <label className='form__label'>Kategoria</label>
      <Select
        styles={selectStyles}
        options={categoryOptions}
        value={categoryOptions.find((option) => option.value === category)}
        onChange={(selected) => setCategory(selected.value)}
        formatOptionLabel={(option) => {
          const Icon = iconMap[option.icon];

          return (
            <div className='select-option'>
              <Icon
                style={{
                  color: option.color,
                  fontSize: "20px",
                }}
              />
              <span>{option.label}</span>
            </div>
          );
        }}
      />
      <label className='form__label'>Data</label>
      <input
        type='date'
        placeholder='Data'
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={addTransaction} className='form__submit'>
        {isEditing ? "Zapisz zmiany" : "Dodaj transakcję"}
      </button>
    </div>
  );
}

export default TransactionForm;
