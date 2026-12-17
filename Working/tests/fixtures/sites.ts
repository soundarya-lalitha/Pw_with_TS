import {test as basetest } from '@playwright/test';

type MyFixtures = {
    module: 'recruit' | 'onboarding' | 'hr';
};                  
export const test = basetest.extend<MyFixtures>({
    module:['onboarding', { option: true }],
    baseURL : async({module}, use) => {
        const urls = {
      onboarding: process.env.ONBOARDING_URL!,
      recruit: process.env.RECRUIT_URL!,
      hr: process.env.HR_URL!,
    };
  
    await use(urls[module]);
        
    },
  });