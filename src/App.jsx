import React, { useState, useEffect } from 'react';
import InputGroup from './components/InputGroup';
import MapSection from './components/MapSection';
import TetrisPanel from './components/TetrisPanel';
import { calculateMonthlyPayment, cleanNumber, formatNumber } from './utils/mortgage';

function App() {
  const [propertyValue, setPropertyValue] = useState('300,000');
  const [downPayment, setDownPayment] = useState('20');
  const [interestRate, setInterestRate] = useState('5.0');
  const [loanTerm, setLoanTerm] = useState('30');
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const propVal = parseFloat(cleanNumber(propertyValue));
    const downPayPercent = parseFloat(cleanNumber(downPayment));
    const rate = parseFloat(cleanNumber(interestRate));
    const term = parseFloat(cleanNumber(loanTerm));

    if (!isNaN(propVal) && !isNaN(downPayPercent) && !isNaN(rate) && !isNaN(term)) {
      const principal = propVal * (1 - downPayPercent / 100);
      const payment = calculateMonthlyPayment(principal, rate, term);
      setMonthlyPayment(payment);
    } else {
      setMonthlyPayment(0);
    }
  }, [propertyValue, downPayment, interestRate, loanTerm]);

  const handleInputChange = (setter) => (value) => {
    // Clean first to get raw numbers/decimals
    const cleaned = cleanNumber(value);
    // Format it back to add commas
    const formatted = formatNumber(cleaned);
    setter(formatted);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <div className="calculator-card">
          <h1 className="app-title">Mortgage Calculator</h1>

          <div className="input-section">
            <InputGroup
              label="Property Value"
              value={propertyValue}
              onChange={handleInputChange(setPropertyValue)}
              prefix="$"
            />
            <InputGroup
              label="Down Payment"
              value={downPayment}
              onChange={handleInputChange(setDownPayment)}
              suffix="%"
            />
            <InputGroup
              label="Interest Rate"
              value={interestRate}
              onChange={handleInputChange(setInterestRate)}
              suffix="%"
            />
            <InputGroup
              label="Loan Term (Years)"
              value={loanTerm}
              onChange={handleInputChange(setLoanTerm)}
            />
          </div>

          <div className="result-section">
            <h2 className="result-label">Estimated Monthly Payment</h2>
            <div className="result-value">{formatCurrency(monthlyPayment)}</div>
          </div>

          <div className="separator" style={{ margin: '30px 0', borderBottom: '1px solid #eee' }}></div>

          <MapSection />
        </div>

        <TetrisPanel />
      </div>
    </div>
  );
}

export default App;
