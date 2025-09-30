import styled from 'styled-components';

export const ListTable = styled.table<{variant?: string}>`
  max-width: 100%;
  border-radius: 4px;
  margin: 0 auto;
  color: #333;
  font-size: 14px;
  font-family: 'Montserrat', 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  box-shadow: 1px 1px 3px 1px;

  border-collapse: collapse;

  padding: 20px 10px;

  thead {
    background-color: #b1b1ff;
  };

  tbody {
    color: #555;
    tr:nth-child(odd) {
      background-color: #efefef;
    }
  }

  th, td {
    padding: 8px 16px;
    min-width: 200px;
    text-align: left;
  }

  .time {
    width: 150px;
  }
  .actions {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 8px;
    width: 120px;
    min-width: 120px;

    .icon {
      cursor: pointer;
    }
  }

  .msg {
    text-align: center;
    padding: 0px;
  }

  ${({variant}) => variant === 'minimalist' ? `
  box-shadow: none;
  thead {
    background-color: #ccc;
  };
  ` : ''}

  @media (max-width: 900px) {
    thead {
      display: none;
    }
    tbody tr {
      display: flex;
      flex-direction: column;
      padding: 8px 16px;
    }
    tbody td {
      padding: 8px 16px;
    }
    tbody td:before {
      content: attr(data-content);
      width: 75px;
      display: block;
      float: left;
      word-wrap: normal;
      color: #3f87acff;
    }

    tbody .action {
      width: 100%;
      div {
        width: 150px;
      }
    }
    tbody .action:before {
      content: '';
    }
  }

`
