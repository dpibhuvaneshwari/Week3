const browserVersion = "Chrome";

function getBrowserVersion() {

    if (browserVersion === "Chrome") {
        let browserVersion = "Firefox"; 
        // let is block-scoped
        // If var is used instead, it displays undefined due to hoisting
    }

    console.log(browserVersion);
}

getBrowserVersion();