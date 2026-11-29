import { createElement } from '@lwc/engine-dom';
import CiDemo from 'c/ciDemo';

describe('c-ci-demo', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders initial name', () => {
        const element = createElement('c-ci-demo', {
            is: CiDemo
        });

        document.body.appendChild(element);

        const paragraph = element.shadowRoot.querySelector('p');

        expect(paragraph.textContent).toBe('Hello, Salesforce!');
    });

    it('changes name after button click', () => {
        const element = createElement('c-ci-demo', {
            is: CiDemo
        });

        document.body.appendChild(element);

        const button = element.shadowRoot.querySelector('lightning-button');

        button.click();

        return Promise.resolve().then(() => {
            const paragraph = element.shadowRoot.querySelector('p');

            expect(paragraph.textContent).toBe('Hello, GitHub Actions!');
        });
    });
});