import React from 'react';
import styled from 'styled-components';

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="loader">
        <div className="justify-content-center jimu-light-loading" />
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .loader {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
  }

  .jimu-light-loading:before,
  .jimu-light-loading:after {
    position: absolute;
    top: 0;
    content: '';
  }

  .jimu-light-loading:before {
    left: -19.992px;
  }

  .jimu-light-loading:after {
    left: 19.992px;
    -webkit-animation-delay: 0.32s !important;
    animation-delay: 0.32s !important;
  }

  .jimu-light-loading:before,
  .jimu-light-loading:after,
  .jimu-light-loading {
    background: #fff;
    -webkit-animation: loading-keys-app-loading 0.8s infinite ease-in-out;
    animation: loading-keys-app-loading 0.8s infinite ease-in-out;
    width: 13.6px;
    height: 32px;
  }

  .jimu-light-loading {
    text-indent: -9999em;
    margin: auto;
    position: absolute;
    right: calc(50% - 6.8px);
    top: calc(50% - 16px);
    -webkit-animation-delay: 0.16s !important;
    animation-delay: 0.16s !important;
  }

  @-webkit-keyframes loading-keys-app-loading {

    0%,
    80%,
    100% {
      opacity: .75;
      box-shadow: 0 0 #fff;
      height: 32px;
    }

    40% {
      opacity: 1;
      box-shadow: 0 -8px #fff;
      height: 40px;
    }
  }

  @keyframes loading-keys-app-loading {

    0%,
    80%,
    100% {
      opacity: .75;
      box-shadow: 0 0 #fff;
      height: 32px;
    }

    40% {
      opacity: 1;
      box-shadow: 0 -8px #fff ;
      height: 40px;
    }
  }`;

export default Loader;
