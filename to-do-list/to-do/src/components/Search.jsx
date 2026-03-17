import { IoIosSearch } from "react-icons/io";
const Search =({search, setSearch}) =>{
    return <div className="busca-container">
        <input type="text" className="campo-busca" value={search} onChange={(e) =>setSearch(e.target.value)} placeholder="Busque sua tarefa pelo título..."/>
         <IoIosSearch className="busca-icon" />    
    </div>

}
export default Search;