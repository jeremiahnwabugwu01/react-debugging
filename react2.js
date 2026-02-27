import React from 'react';

// Functional component expecting onToggle prop
const Toggle = ({ onToggle }) => {
  return (
    <button onClick={onToggle}>
      Toggle Counter
    </button>
  );
};

export default Toggle;