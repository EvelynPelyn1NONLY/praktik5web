import React from 'react';
import './App.css';
import EventDemo from './components/EventDemo'; // Import komponen EventDemo
import FormDemo from './components/FormDemo';   // Import komponen FormDemo

// Gunakan 'function' (huruf kecil) untuk mendefinisikan komponen
function App() {
  return (
    <div className="App">
      <h1>Praktik Penanganan Event dan Form - Pertemuan 5</h1>
      {/* Memanggil kedua komponen demo */}
      <EventDemo />
      <FormDemo />
    </div>
  );
}

export default App;