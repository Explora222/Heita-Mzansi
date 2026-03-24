/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Detail from './pages/Detail';
import Auth from './pages/Auth';
import Subscription from './pages/Subscription';
import MyList from './pages/MyList';
import Watch from './pages/Watch';
import Creators from './pages/Creators';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-black text-white font-sans selection:bg-[#4ade80] selection:text-white">
          <Navbar />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/detail/:id" element={<Detail />} />
              <Route path="/watch/:id" element={<Watch />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/mylist" element={<MyList />} />
              <Route path="/creators" element={<Creators />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
