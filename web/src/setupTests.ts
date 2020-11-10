// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/extend-expect';
import axios from 'axios';
import MockAdapter from "axios-mock-adapter";

// Prevent "TypeError: window.URL.createObjectURL is not a function" (https://github.com/mapbox/mapbox-gl-js/issues/3436#issuecomment-421117409)
window.URL.createObjectURL = function() {};
global.HttpMock = new MockAdapter(axios);