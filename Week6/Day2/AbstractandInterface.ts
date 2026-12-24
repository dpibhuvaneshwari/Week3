// Interface
interface PageRules {
    verifyPage(): void;
}

// Abstract Parent Class
abstract class BasePage {

    waitForPageLoad() {
        console.log("Page loading completed");
    }

    getPageTitle() {
        console.log("Fetching the page title");
    }
}

// Login Page Class
class LoginPage extends BasePage implements PageRules {

    verifyPage() {
        console.log("Login page verification successful");
    }

    enterUsername() {
        console.log("Username entered successfully");
    }

    enterPassword() {
        console.log("Password entered successfully");
    }

    clickLogin() {
        console.log("Login button clicked successfully");
    }
}

// Product Page Class
class ProductPage extends BasePage implements PageRules {

    verifyPage() {
        console.log("Product page verification successful");
    }

    searchProduct() {
        console.log("Searching for a product");
    }

    addToCart() {
        console.log("Product added to cart");
    }
}

// Creating LoginPage object
let login = new LoginPage();

login.waitForPageLoad();
login.verifyPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();
login.getPageTitle();
