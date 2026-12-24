// Parent Class
class WebComponent {

    selector: string;

    constructor(element: string) {
        this.selector = element;
    }

    click() {
        console.log(`Clicking the element: ${this.selector}`);
    }

    focus() {
        console.log(`Focusing on the element: ${this.selector}`);
    }
}

// Child Class
class Button extends WebComponent {

    click() {
        super.click();
        console.log("Button click action completed");
    }
}

// Child Class
class TextInput extends WebComponent {

    value: string = "";

    enterText(text: string) {
        this.value = text;
        console.log(`Entered text: ${this.value}`);
    }
}

// Function to test the components
function testComponents() {

    let submitButton = new Button("Submit Button");

    let usernameInput = new TextInput("Username Textbox");

    submitButton.click();

    submitButton.focus();

    usernameInput.enterText("Bhuvaneshwari");

    usernameInput.focus();
}

testComponents();
