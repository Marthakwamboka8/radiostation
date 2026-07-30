
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Home from './components/Home';
import Signin from './components/Signin';
import AdminDashboard from "./components/AdminDashboard";
import Donate from "./components/Donate";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AdminDonation from "./components/AdminDonation";
import Prayerrequest from './components/Prayerrequest';
import AdminPrograms from "./components/AdminPrograms";
import Programs from "./components/Programs";
import AdminPrayerRequests from "./components/AdminPrayerRequests";
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* navbar goes here  */}
        <Navbar />

        {/* nav link  */}
        {/* <nav className='bg-light'>
          <Link to="/" className='btn btn-info m-1'>Home </Link>
          <Link to="/Signup" className='btn btn-info m-1'> Signup </Link>
          <Link to="/Signin" className='btn btn-info m-1'>Signin </Link>
          

        </nav> */}
        {/* Routes  */}
        <Routes>
          <Route
    path="/programs"
    element={<Programs />}
/>
          <Route path='/' element={<Home />} />
          <Route path='/Prayerrequest' element={<Prayerrequest/>}/>
          <Route path='/Signin' element={<Signin />} />
          <Route path='/donate' element={<Donate/>}/>
          <Route
    path="/admin/dashboard"
    element={<AdminDashboard />}
/>
<Route
    path="/admin/donation"
    element={<AdminDonation />}
/>

<Route
    path="/admin/prayers"
    element={<AdminPrayerRequests />}
/>

<Route
    path="/admin/programs"
    element={<AdminPrograms />}
/>


        </Routes>
      </div>
  
    </BrowserRouter>
  );
}

export default App;
