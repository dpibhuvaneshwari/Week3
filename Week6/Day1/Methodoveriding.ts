// Parent Class
class Browser {

    browserName: string;
    browserVersion: number;

    constructor(name: string, version: number) {
        this.browserName = name;
        this.browserVersion = version;
    }

    openURL() {
        console.log("Opening browser URL");
    }

    closeBrowser() {
        console.log("Closing browser");
    }

    navigateBack() {
        console.log("Navigating to previous page");
    }
}

// Child Class - Chrome
class Chrome extends Browser {

    openIncognito() {
        console.log("Opening Chrome in incognito mode");
    }

    clearCache() {
        console.log("Clearing Chrome browser cache");
    }

    openURL() {
        super.openURL();
        console.log("Opening URL in Chrome");
    }
}

// Child Class - Edge
class Edge extends Browser {

    takeSnap() {
        console.log("Taking screenshot in Edge");
    }

    clearCookies() {
        console.log("Clearing Edge browser cookies");
    }

    navigateBack() {
        super.navigateBack();
        console.log("Navigating back in Edge");
    }
}

// Child Class - Safari
class Safari extends Browser {

    readerMode() {
        console.log("Enabling Safari reader mode");
    }

    fullScreenMode() {
        console.log("Enabling Safari full screen mode");
    }

    closeBrowser() {
        super.closeBrowser();
        console.log("Safari browser closed successfully");
    }
}

// Creating Safari object
let safariBrowser = new Safari("Safari", 18);

console.log(safariBrowser.browserName);
console.log(safariBrowser.browserVersion);

safariBrowser.openURL();
safariBrowser.closeBrowser();
safariBrowser.navigateBack();
safariBrowser.readerMode();
safariBrowser.fullScreenMode();

// Creating Chrome object
let chromeBrowser = new Chrome("Chrome", 145);

console.log(chromeBrowser.browserName);
console.log(chromeBrowser.browserVersion);

chromeBrowser.openIncognito();
chromeBrowser.clearCache();
chromeBrowser.closeBrowser();
chromeBrowser.navigateBack();
chromeBrowser.openURL();

// Creating Edge object
let edgeBrowser = new Edge("Edge", 145);

console.log(edgeBrowser.browserName);
console.log(edgeBrowser.browserVersion);

edgeBrowser.takeSnap();
edgeBrowser.clearCookies();
edgeBrowser.closeBrowser();
edgeBrowser.navigateBack();
edgeBrowser.openURL();
