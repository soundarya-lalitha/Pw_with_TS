import {test as basetest } from '@playwright/test';
import { RecruitPageObject } from '../helpers/RecruitPageObject.js';

type MyPOMFixtures = {
    recruitPage: RecruitPageObject;

};

export const test = basetest.extend<MyPOMFixtures>({
    recruitPage: async ({ page }, use) => {
        const recruitPage = new RecruitPageObject(page);
        await use(recruitPage);
    }

})