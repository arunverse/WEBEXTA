/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route } from 'react-router-dom';
import Cursor from './components/Cursor';
import Header from './components/Header';
import SmoothScroll from './components/SmoothScroll';
import GlobalCanvas from './components/GlobalCanvas';

import Home from './pages/Home';
import DivisionDetail from './pages/DivisionDetail';
import ServicesPage from './pages/ServicesPage';
import Contact from './pages/Contact';
import Products from './pages/Products';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import Careers from './pages/Careers';
import Apply from './pages/Apply';

import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <GlobalCanvas />
      <Cursor />
      <Header />
      
      <SmoothScroll>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:id" element={<InsightDetail />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/division/:id" element={<DivisionDetail />} />
        </Routes>
      </SmoothScroll>
    </ErrorBoundary>
  );
}



