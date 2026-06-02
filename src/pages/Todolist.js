import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import "../asstes/Todolist.scss"
import { useState } from 'react';


const Todolist = ()=>{
const [todos, setTodos] = useState([{id :1, judul : "Belajar React"}])
const [input, setInput] = useState("")


const handleClick = (e,todo)=>{
    if(e.target.id === "edit"){
        setTodos(todos.map(list => list.id === todo.id ? {...list, judul: input} : list ));
        setInput("");
    }
    else if(e.target.id === "hapus"){
        setTodos(
            todos.filter((list)=> list.id !== todo.id)
        )
    }

}

const handleSubmit = () => {
    if (!input.trim()) return;

    setTodos([
        ...todos,
        {
            id: Date.now(),
            judul: input
        }
    ]);

    setInput("");
};
    return(
        <div className="Containerutama">
            <span className='Title'>Todolist</span>
            <div className="InputContainer">
                <InputText placeholder='New Todo' value={input} onChange={(e)=>setInput(e.target.value)}/>
                <Button label="Submit" onClick={handleSubmit} />
            </div>
            <div className='ListContainer'>
                {
                    todos.map((todo)=>{
                        return(
                        <div className='list'>
                            <span className='isi'>{todo.judul}</span>
                            <Button id='edit' label="Edit" severity="warning" onClick={(e)=>handleClick(e,todo)}/>
                            <Button id='hapus' label="Delete" severity="danger" onClick={(e)=> handleClick(e, todo) }  />
                        </div>
                        )
                    })
                }
                
            </div>

        </div>
    )
}


export default Todolist