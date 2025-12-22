import React from 'react';
import { OnLaunchService } from './onLaunch';
import { TranslateService } from './translate';
import { ApiService } from './api';

class Services {
  t = new TranslateService();
  api = new ApiService();
  onLaunch = new OnLaunchService();
}

export const services = new Services();

const ServicesContext = React.createContext<Services>(services);

export const ServicesProvider: React.FC<{children: React.ReactNode}> = ({children}) => (
  <ServicesContext.Provider value={services}>
    {children}
  </ServicesContext.Provider>
);

export const useServices = (): Services => React.useContext(ServicesContext);

export const initServices = async (): Promise<void> => {
  for (const key in services) {
    if (Object.prototype.hasOwnProperty.call(services, key)) {
      const s = (services as any)[key];
      if (s.init && typeof s.init === 'function') {
        await s.init();
      }
    }
  }
};