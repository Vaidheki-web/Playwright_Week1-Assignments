function launchBrowser(browserName){
    if (browserName == "Chrome")
        console.log("Launch Browser")
    else
        console.log("No Launch")
}
function runTests(testType){
    switch (testType){
        case "smoke":
            console.log("Smoke Test")
            break;
        case "sanity":
            console.log("Sanity Test")
            break;
        case "regression":
            console.log("Regression Test")
            break;
        default:
            console.log("Smoke Test")
            break;
    }
}
launchBrowser("Chrome")
runTests("sanity")
runTests("regression")
runTests("default")