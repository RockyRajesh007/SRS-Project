import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { SubscriptionProvider } from './context/SubscriptionContext';
import Navbar from './components/Navbar';
import SubscriptionList from './components/SubscriptionList';
import AddSubscription from './components/AddSubscription';
import SubscriptionDetails from './components/SubscriptionDetails';
import SubscriptionStatus from './components/SubscriptionStatus';

function App() {
  return (
    <Router>
      <SubscriptionProvider>
        <div className="App">
          <Navbar />
          <Switch>
            <Route path="/" exact component={SubscriptionList} />
            <Route path="/add-subscription" component={AddSubscription} />
            <Route path="/subscription/:id" component={SubscriptionDetails} />
            <Route path="/subscription-status/:id" component={SubscriptionStatus} />
          </Switch>
        </div>
      </SubscriptionProvider>
    </Router>
  );
}

export default App;