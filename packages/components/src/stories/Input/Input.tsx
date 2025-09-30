import { useRef, useCallback, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useClickOutside } from '../hooks/useClickOutside';

const InputContainer = styled.div`
  padding: 4px 2px;

  .selection {
    cursor: pointer;
    min-width: 100px;
    min-height: 14px;
  }

`

export interface InputProps {
  value: string;
  onChange(st: string): void;
  onPersist(): void;
}

export const Input = ({ value, onChange, onPersist }: InputProps) => {
  const outisdeRef = useRef(null);
  const inputRef = useRef(null);
  const [editing, setEditing] = useState(false);

  const clickOutsideHandle = useCallback(() => setEditing(false), []);
  useClickOutside(outisdeRef, clickOutsideHandle);

  useEffect(() => {
    if (editing && inputRef.current) {
      (inputRef.current as HTMLInputElement).focus();
    }
  }, [inputRef.current, editing]);

  return (
    <InputContainer ref={outisdeRef}>
      {!editing && (
      <div className="selection" onClick={() => setEditing(true)}>{value}</div>
      )}
      {editing && (
        <input ref={inputRef} type="text"
          value={value} onChange={(e) => onChange(e.target.value)}
          onBlur={() => {setEditing(false); onPersist()}} />
      )}
    </InputContainer>
  )
};

export default Input;
