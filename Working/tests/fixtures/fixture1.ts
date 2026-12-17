import {test as basetest } from '@playwright/test';

type MyFixtures = {
    fixture1: any;
};                  
export const test = basetest.extend<MyFixtures>({
    fixture1: async({}, use:any) => {
        // Setup code for the fixture
        const constValue = 'This is my fixture number1';
        console.log('Before part of  fixture1');
        await use(constValue);
        console.log('After part of  fixture1');
        
    }
  })