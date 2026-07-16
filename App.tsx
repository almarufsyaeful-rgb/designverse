import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { ProductDetails } from './pages/ProductDetails';
import { Dashboard } from './pages/Dashboard';
import { Cart } from './pages/Cart';
import { Categories } from './pages/Categories';
import { AIFeatures } from './pages/AIFeatures';
import { Login } from './pages/Login';
import { StaticPage } from './pages/StaticPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="categories" element={<Categories />} />
          <Route path="ai-features" element={<AIFeatures />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          
          <Route path="sell" element={<StaticPage title="Open a Shop" content="Start selling your digital assets today. We take a flat 5% fee on all sales, and our AI helps you optimize your listings to maximize your revenue." />} />
          <Route path="payouts" element={<StaticPage title="Payouts & Fees" content="We offer fast payouts via Stripe, PayPal, and Crypto. Our fee structure is simple: 5% flat fee on all transactions, with no hidden costs." />} />
          <Route path="about" element={<StaticPage title="About Us" content="Designverse is a global marketplace connecting millions of creators and buyers. We believe in empowering designers with AI tools to build the future of digital assets." />} />
          <Route path="careers" element={<StaticPage title="Careers" content="Join our team and help us build the next generation of AI-powered design tools. We are always looking for talented engineers, designers, and product managers." />} />
          <Route path="terms" element={<StaticPage title="Terms of Service" />} />
          <Route path="privacy" element={<StaticPage title="Privacy Policy" />} />

          <Route path="*" element={<div className="p-24 text-center">Page not found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
