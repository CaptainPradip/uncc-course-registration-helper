document.addEventListener('DOMContentLoaded', function () {
    const userInput = document.getElementById('userInput');
    const submitButton = document.getElementById('submitButton');
    userInput.addEventListener('input', function (event) {
        const value = event.target.value;
        // Remove characters that are not digits, commas, or spaces
        event.target.value = value.replace(/[^0-9, ]/g, '');
      });
    submitButton.addEventListener('click', function () {
      const inputValue = userInput.value;
      const crnArray = inputValue.split(/[,\s]+/).filter(crn => crn.trim() !== "");
        console.log(crnArray);
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
            chrome.tabs.sendMessage(tabs[0].id, { action: "registerCourse", data:crnArray });
          });
    });
  });
  
