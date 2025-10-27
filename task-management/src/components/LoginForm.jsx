// src/components/LoginForm.jsx
import { isValidPmcEmail } from '../utils/validators';
import { useState } from 'react';

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  //Submit method
  const handleSubmit = e => {
    e.preventDefault();
    //Validor To validate Email Logic
    if (!isValidPmcEmail(email)) {
      setError('Must be a valid @pmccommerce.com email');
      return;
    }
    setError('');
    onLogin(email); // Pass email up to LoginPage
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <input
        type="email"
        placeholder="you@pmccommerce.com"
        value={email}
        //Update email value on change
        onChange={e => setEmail(e.target.value)}
        required
      />
      <button type="submit">Get Started</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default LoginForm;
