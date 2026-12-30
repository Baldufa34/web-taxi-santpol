import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import {TaxiComasWebOficial} from './components/generated/TaxiComasWebOficial';
import './base.css';
hydrateRoot(document.getElementById('root')!, <TaxiComasWebOficial/>);
