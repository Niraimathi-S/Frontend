import { useState } from 'react';

export function SyncedInputs() {
  const [text, setText] = useState('');
  function handleChange(e) {
    setText(e.target.value);
  }
  return (
    <>
      <h2>Synched Input example</h2>
    <div className="synced-inputs">
      <Input label="first input" value={text} onChange={handleChange} />
      <Input label="second input" value={text} onChange={handleChange} />
    </div>
    </>
  );
}

function Input({ label, value, onChange }) {

  return (
    <label>
      {label}
      {' '}
      <input
        value={value}
        onChange={onChange}
      />
    </label>
  );
}
