import { createGlobalStyle } from "styled-components";
import { breakpointValues } from "./themes/breakpoints";

export const GlobalStyles = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html {
        font-size: 14px;
        max-width: 100%;
        overflow-x: clip;
    }
    
    body {
        background: ${({ theme }) => theme.colors.background};
        -webkit-font-smoothing: antialiased;
        max-width: 100%;
        overflow-x: clip;
    }
    
    body, input, textarea, button {
        font-family: 'Roboto', Arial;
        font-weight: 400;
    }

    h1, h2, h3, h4, h5, h6, strong {
        font-weight: 400;
    }

    button {
        cursor: pointer;
    }

    [disabled] {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .handler { 
        svg {
        color: yellow;
        background-color: #0B1222;
        border-radius: 50%;
        padding: 5px;
        height:100%;
        width: 100%;
        }
    }

    .react-modal-overlay {
        display: flex;
        align-items: center;
        justify-content: center;
        
        position: fixed;
        top: 0;
        bottom: 0;
        right: 0;
        left: 0;
        background: rgba(0, 0, 0, 0.5);
    }

    .react-modal-content {
        width: 100%;
        max-width: 576px;
        background:  ${({ theme }) => theme.colors.background};;
        padding: 3rem;
        position: relative;
        border-radius: 0.25rem;
    }

    .react-modal-close {
        position: absolute;
        right: 1.5rem;
        top: 1.5rem;
        border: 0;
        background: transparent;

        transition: 0.2;

        &:hover {
            filter: brigtness(0.8);
        }
    }

    .customOverlay {
        backdrop-filter: blur(4px);
        padding: 0;
    }

    .customModal {
        padding: 0;
        border-radius: 8px;
        max-height: calc(100vh - 48px);
        overflow: hidden;
    }

    @media (min-width: ${breakpointValues.lg}px) {
        .react-responsive-modal-containerCenter {
            display: flex !important;
            align-items: center;
            justify-content: center;
            text-align: center;
        }

        .customModal {
            display: inline-flex;
            flex-direction: column;
            margin: 1.2rem auto !important;
            width: auto;
            max-width: min(800px, 90vw);
            vertical-align: middle;
        }
    }

    @media (max-width: ${breakpointValues.lg - 1}px) {
        .react-responsive-modal-containerCenter {
            display: flex !important;
            align-items: flex-end;
            justify-content: center;
        }

        .customModal {
            display: flex;
            flex-direction: column;
            width: 100% !important;
            max-width: 100% !important;
            height: 100%;
            max-height: 100vh;
            margin: 0 !important;
            border-radius: 0;
        }

        .react-modal-close,
        .react-responsive-modal-closeButton {
            min-width: 44px;
            min-height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 8px;
        }
    }
    
`;
