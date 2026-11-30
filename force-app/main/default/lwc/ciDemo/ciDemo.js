import { LightningElement } from 'lwc';

export default class CiDemo extends LightningElement {
    name = 'Salesforce';
    clickCount = 0;

    handleClick() {
        this.name = 'GitHub Actions';
        this.clickCount += 1;
    }
}