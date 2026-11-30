import { useState } from "react";
 interface PropsCharacter{
    name: string;
    race: string;
    cClass: string;
    lvl: number;
    desc: string;
    isPublic: boolean;
  }

 function Character({name, race, cClass, lvl, desc, isPublic}: PropsCharacter){
  return(<>
  <div className="card shadow mb-3" >
    <div className="card-body">
    <h5 className="card-title">{name}</h5>
    <h6 className="card-subtitle mb-2 text-muted">
          {race} | {cClass}
        </h6>

        <p className="card-text">{desc}</p>

        <p className="card-text">
          Level: {lvl}
        </p>

        <span className={`badge ${isPublic ? "bg-success" : "bg-secondary"}`}>
          {isPublic ? "Public" : "Private"}
        </span>
    </div></div></>)
 };


function App() {
 const [formData, setFormData] = useState({
  cName: "",
  race: "",
  cClass:"",
  lvl: 0,
  desc: "",
  isPublic: true

});
const classes: string[] = ["wojownik", "mag", "lucznik"];


const classesItems = classes.map(classs => <option key={classs} value={classs}>{classs}</option>)

const[characters, setCharacters] = useState<PropsCharacter[]>([]);
function createCharacter(event:any){
  event.preventDefault();

  if (formData.race === "") {
    alert("Wybierz rasę!");
    return;
  }

  if (formData.cClass === "") {
    alert("Wybierz klasę!");
    return;
  }

  const newCharacter: PropsCharacter = {
    name: formData.cName,
    race: formData.race,
    cClass: formData.cClass,
    lvl: Number(formData.lvl),
    desc: formData.desc,
    isPublic: formData.isPublic
  };
  
setCharacters(prev=>[...prev, newCharacter]);

  

  console.log("Formularz został wysłany!");
}
function handleChange(event: any) {
  const { name, value, type, checked } = event.target;

  setFormData(prev => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value
  }));

  
}
// function handleChange(event:any){
//   const{name,value} = event.target;
//   setFormData(prev=>({
//     ...prev,
//     [name]: value

//   }));

// }





  return (
   
    <div className="container mt-4">
    <div className="row">
      <div className="col-md-6">
    <div className="input-group"> <form onSubmit={createCharacter}>
      <label htmlFor="cname">Name:</label>
      <input
        type="text"
        name="cName"
        value={formData.cName}

        onChange={handleChange}

        placeholder="cname"
        minLength={3}
        maxLength={20}
        required
      />
      <label htmlFor="race">Race:</label>
      <select id="race" name="race" value={formData.race} onChange={handleChange} required>
        <option value="">--wybierz--</option>
        <option value="czlowiek">Human</option>
        <option value="elf">Elf</option>
        <option value="krasnolud">Dwarf</option>
        <option value="ork">Ork</option>
      </select>

      <label htmlFor="cClass">class:</label>
      <select id="cClass" name="cClass" value={formData.cClass} onChange={handleChange} required>
        <option value="">--wybierz--</option>
        {classesItems}
      </select>

<label htmlFor="lvl">Level:</label>
        <input
        type="number"
        name="lvl"
        value={formData.lvl}

        onChange={handleChange}
        
        min="1"
        max="100"
        required
      />
<label htmlFor="desc">Description:</label>
      <textarea
        name="desc"
        value={formData.desc}

        onChange={handleChange}

        placeholder="desc"
        
        maxLength={200}
        required
      />

      <label htmlFor="isPublic">Public character:</label>

      <input type="checkbox" name="isPublic" checked={formData.isPublic} onChange={handleChange}/>

      <button type="submit">Wyślij</button>
</form>
    </div></div>
     <div className="col-md-6">
      {characters.map((character, index)=> (
        <Character key={index} name={character.name} race={character.race}
        cClass={character.cClass} lvl = {character.lvl} desc={character.desc} isPublic={character.isPublic} />
      ))}
        {/* <Character
          name={formData.cName}
          race={formData.race}
          cClass={formData.cClass}
          lvl={formData.lvl}
          desc={formData.desc}
          isPublic={formData.isPublic}
        /> */}
      </div></div></div>
  );
}

export default App;