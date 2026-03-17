import { useState,useRef,useEffect } from "react";
import { TbAdjustmentsHorizontal } from "react-icons/tb";

const Filter = ({ setFilter }) => {
  const [open, setOpen] = useState(false);
   const menuRef = useRef(null);
    useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="filtro" ref={menuRef}>
      <TbAdjustmentsHorizontal className="icon-filter" onClick={() => setOpen(!open)}/>
      {open && (
        <div className="menu-filtro">
          <p value="">Categoria</p>
          <p onClick={() => setFilter("Todas")}>Todas</p>
          <p onClick={() => setFilter("Alta")}>Alta</p>
          <p onClick={() => setFilter("Media")}>Média</p>
          <p onClick={() => setFilter("Baixa")}>Baixa</p>
        </div>
      )}
    </div>
  );
};

export default Filter;