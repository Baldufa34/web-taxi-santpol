import React from 'react';
import {renderToString} from 'react-dom/server';
import {TaxiComasWebOficial} from './components/generated/TaxiComasWebOficial';
export function render(){return renderToString(<TaxiComasWebOficial/>);}
