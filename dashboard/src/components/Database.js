// Database.js
import { useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_DOMINIO",
  databaseURL: "TU_URL",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export default function Database() {
  const [name, setName] = useState("");

  const saveData = () => {
    push(ref(db, "usuarios"), { nombre: name });
  };

  return (
    <div>
      <input onChange={e => setName(e.target.value)} />
      <button onClick={saveData}>Guardar</button>
    </div>
  );
}