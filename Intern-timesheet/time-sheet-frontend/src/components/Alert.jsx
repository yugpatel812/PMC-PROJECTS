import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import '../css/Alert.css';

const Alert = ({ message, type = 'success' }) => {
  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div className={`alert ${isSuccess ? 'alert-success' : 'alert-error'}`}>
      {isSuccess ? (
        <CheckCircle className="alert-icon success-icon" />
      ) : (
        <XCircle className="alert-icon error-icon" />
      )}
      <p className="alert-message">{message}</p>
    </div>
  );
};

export default Alert;
