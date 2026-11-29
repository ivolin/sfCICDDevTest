import { LightningElement } from 'lwc';

export default class CiDemo extends LightningElement {
    name = 'Salesforce';

    handleClick() {
        this.name = 'GitHub Actions';
    }
}