import { LightningElement } from 'lwc';

export default class Challenge extends LightningElement {
    secret = '';
    visible = false;

    get fieldType() {
        // TODO: Return 'text' while the secret is visible and 'password' while it is hidden
        return this.visible ? 'text' : 'password';
    }

    get toggleLabel() {
        // TODO: Return 'Hide' while the secret is visible and 'Show' while it is hidden
        return this.visible ? 'Hide' : 'Show';
    }

    get lengthLabel() {
        // TODO: Return the character count, using the singular word for exactly one character
         console.log(this.secret.length);
        return this.secret?.length === 1 ? '1 Character' : `${this.secret?.length} characters`;
    }

    get strengthLabel() {
        // TODO: Return 'Strong' from eight characters onward and 'Weak' below that
        console.log(this.secret.length);
        return this.secret?.length >= 8 ? 'Strong' : 'Weak';
    }

    handleInput(event) {
        // TODO: Store what the user typed so the labels can react to it
        this.secret = event?.target?.value; 
    }

    handleToggle() {
        // TODO: Flip the component between showing and hiding the secret
        this.visible = !this.visible;
    }
}
