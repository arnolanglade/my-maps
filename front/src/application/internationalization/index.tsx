import React from 'react';
import { IntlProvider as IntlProviderReact } from 'react-intl';

import en from './translation/en.json';
import fr from './translation/fr.json';

type Translations = {
  [key: string]: {
    [key: string]: string
  };
};

const locale: string = navigator.language.split(/[-_]/)[0] || 'en';
const translations: Translations = { en, fr };

const IntlProvider: React.FC = ({ children }) => {
  return (
    <IntlProviderReact locale={locale} messages={translations[locale]}>
      {children}
    </IntlProviderReact>
  );
};

export default IntlProvider;
