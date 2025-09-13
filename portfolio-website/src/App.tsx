import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import EverythingElse from './pages/EverythingElse';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './styles/App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/portfolio" component={Portfolio} />
          <Route path="/everything-else" component={EverythingElse} />
        </Switch>
        <Footer />
      </div>
    </Router>
  );
};

export default App;