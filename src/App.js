import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import { Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
// Main pages
import Home from './components/Home';
import Navbar from './components/Navbar';

// User authentication
import Signup from './components/Signup';
import UserSignin from './components/UserSignin';

// Bible
import Bible from "./components/Bible";
import BibleBooks from "./components/BibleBooks";
import ChapterList from "./components/ChapterList";
import BibleReader from "./components/BibleReader";
import VerseList from "./components/VerseList";

import SearchBible from "./components/SearchBible";
import Radio from './components/Radio';
import AdminSermons from "./components/AdminSermons";
// Donations
import Donate from "./components/Donate";

// Prayer requests
import Prayerrequest from "./components/Prayerrequest";

// Programs
import Programs from "./components/Programs";

// Admin
import RequireAdmin from "./components/RequireAdmin";
import AdminDashboard from "./components/AdminDashboard";
import AdminDonation from "./components/AdminDonation";
import AdminPrayerRequests from "./components/AdminPrayerRequests";
import AdminPrograms from "./components/AdminPrograms";
import AdminRadio from "./components/AdminRadio";
import Sermon from "./components/Sermon";



function App() {
  return (
    <div className="App">

      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>

        {/* =========================
            MAIN WEBSITE
        ========================== */}

        <Route
          path="/"
          element={<Home />}
        />
        <Route path="/sermon" element={<Sermon />} />

        <Route
          path="/programs"
          element={<Programs />}
        />

        <Route
          path="/Prayerrequest"
          element={<Prayerrequest />}
        />

        <Route
          path="/donate"
          element={<Donate />}
        />


        {/* =========================
            USER ACCOUNT
        ========================== */}

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/signin"
          element={<UserSignin />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/radio"
          element={<Radio />}
        />


        {/* =========================
            BIBLE
        ========================== */}

        <Route
          path="/bible"
          element={<Bible />}
        />

        <Route
          path="/bible/books"
          element={<BibleBooks />}
        />

        <Route
          path="/bible/chapters/:book"
          element={<ChapterList />}
        />

        <Route
          path="/bible/verses/:book/:chapter"
          element={<BibleReader />}
        />

        <Route
          path="/bible/search"
          element={<SearchBible />}
        />

        <Route
          path="/bible/verse"
          element={<VerseList />}
        />


        {/* =========================
            ADMIN (protected)
        ========================== */}

        <Route
          path="/admin/sermons"
          element={<RequireAdmin><AdminSermons /></RequireAdmin>}
        />

        <Route
          path="/admin/dashboard"
          element={<RequireAdmin><AdminDashboard /></RequireAdmin>}
        />

        <Route
          path="/admin/donation"
          element={<RequireAdmin><AdminDonation /></RequireAdmin>}
        />

        <Route
          path="/admin/prayers"
          element={<RequireAdmin><AdminPrayerRequests /></RequireAdmin>}
        />

        <Route
          path="/admin/radio"
          element={<RequireAdmin><AdminRadio /></RequireAdmin>}
        />

        <Route
          path="/admin/programs"
          element={<RequireAdmin><AdminPrograms /></RequireAdmin>}
        />

      </Routes>

    </div>
  );
}

export default App;
