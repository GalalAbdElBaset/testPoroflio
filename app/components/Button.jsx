import React from "react";
import styled from "styled-components";

const Button = () => {
  return (
    <StyledWrapper>
      <button className="neu-button">Send Message </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .neu-button {
    background-color: #f6f4f4;
    border-radius: 50px;
    box-shadow: inset 4px 4px 10px #d8d8d8, inset -4px -4px 10px #ffffff;
    color: #4d4d4d;
    cursor: pointer;
    font-size: 18px;
    padding: 15px 40px;
    transition: all 0.2s ease-in-out;
    border: 2px solid rgb(206, 206, 206);
  }

  .neu-button:hover {
    box-shadow: inset 2px 2px 5px #bcbcbc, inset -2px -2px 5px #ffffff,
      2px 2px 5px #bcbcbc, -2px -2px 5px #ffffff;
  }

  .neu-button:focus {
    outline: none;
    box-shadow: inset 2px 2px 5px #bcbcbc, inset -2px -2px 5px #ffffff,
      2px 2px 5px #bcbcbc, -2px -2px 5px #ffffff;
  }
`;

export default Button;
