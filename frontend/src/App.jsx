import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'; // or whatever your CSS file is
import CreateStudent from './createStudent';
import Student from './Student';
import UpdateStudent from './UpdateStudent';
const App = () => {
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Student />} />
          <Route path='/create' element={<CreateStudent />} />
           <Route path='/update/:id' element={<UpdateStudent/>} />
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
