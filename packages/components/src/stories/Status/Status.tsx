import { useRef, useCallback, useState } from 'react';
import { STATUS } from '@repo/shared-types/db';
import styled from 'styled-components';
import { useClickOutside } from '../hooks/useClickOutside';

const StatusContainer = styled.div`
  position: relative;
  padding: 4px 2px;
  border-radius: 4px;

  .selection {
    cursor: pointer;
  }

  .options {
    background-color: #fff;
    position: absolute;
    z-index: 10;
    list-style: none;

    box-shadow: 1px 1px 3px 1px;
    padding: 4px;
    margin: 0px;

    li {
      padding: 0px 4px;
      cursor: pointer;
    }
    li:hover {
      background-color: #DDE;
    }
  }
`

const printStatus = (st: STATUS) => {
  if (st === STATUS.PENDING) {
    return 'pending';
  } else if (st === STATUS.DONE) {
    return 'done';
  } else if (st === STATUS.CANCELLED) {
    return 'cancelled';
  }

  return 'submitted';
}

export interface StatusProps {
  status: STATUS;
  onChangeStatus(st: STATUS): void;
}

export const Status = ({ status, onChangeStatus }: StatusProps) => {
  const outisdeRef = useRef(null)
  const [open, setOpen] = useState(false);

  const clickOutsideHandle = useCallback(() => setOpen(false), []);
  useClickOutside(outisdeRef, clickOutsideHandle);

  const selectOption = (st: STATUS) => () => {
    setOpen(false);
    onChangeStatus(st);
  };
 
  return (
    <StatusContainer ref={outisdeRef}>
      <div className="selection" onClick={() => setOpen(true)}>{printStatus(status)}</div>
      {open && (
      <ul className="options">
        <li role="option" onClick={selectOption(STATUS.SUBMITTED)}>{printStatus(STATUS.SUBMITTED)}</li>
        <li role="option" onClick={selectOption(STATUS.PENDING)}>{printStatus(STATUS.PENDING)}</li>
        <li role="option" onClick={selectOption(STATUS.DONE)}>{printStatus(STATUS.DONE)}</li>
        <li role="option" onClick={selectOption(STATUS.CANCELLED)}>{printStatus(STATUS.CANCELLED)}</li>
      </ul>
      )}
    </StatusContainer>
  )
};

export default Status;
