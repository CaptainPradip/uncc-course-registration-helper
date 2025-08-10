function registerCourse(courseCRN) {
    const inputIds = [];
    const enterCRNBtn = document.getElementById("enterCRNs-tab");
    enterCRNBtn.click();
    const addAnotherCRN = document.getElementById("addAnotherCRN");
    for (let index = 1; index <= courseCRN.length && index <= 10; index++) {
        addAnotherCRN.click();
        const id = "txt_crn" + index;
        inputIds.push(id);
    }
    for (let index = 0; index < courseCRN.length && index < 10; index++) {
        const crn = courseCRN[index];
        const id = inputIds[index];
        let element = document.getElementById(id);
        if (element)
            element.value = crn;
    }
    /**
     * Comment below line for manual button click
     */
    const addToSummaryBtn = document.getElementById("addCRNbutton");
    addToSummaryBtn.click();
    setTimeout(() => {
        const submitBtn = document.getElementById("saveButton");
        submitBtn.click(); 
    }, 0);
}
window.registerCourse = registerCourse;
// Listen for messages from the extension (e.g., popup.js)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "registerCourse") {
     console.log(message);
     try {
        registerCourse(message.data);
     } catch (error) {
        
     }
     
    }
  });