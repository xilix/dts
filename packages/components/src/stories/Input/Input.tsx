import { useRef, useCallback, useEffect, useState } from 'react';
import { STATUS } from '@repo/shared-types/db';
import styled from 'styled-components';
import { useClickOutside } from '../hooks/useClickOutside';

const InputContainer = styled.div`
  padding: 4px 2px;

  .selection {
    cursor: pointer;
  }

`

export interface InputProps {
  value: string;
  onChange(st: string): void;
}

export const Input = ({ value, onChange }: InputProps) => {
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
        <input ref={inputRef} type="text" value={value} onChange={onChange} onBlur={() => setEditing(false)} />
      )}
    </InputContainer>
  )
};

export default Input;
