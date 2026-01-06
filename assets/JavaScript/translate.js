let notbodyData = {};
let log_inData = {};
let sign_upData = {};
let forgot_passwordData = {};
let settingsData = {};
let helpData = {};

Promise.all([
    fetch('assets/Data/Language_data/notbody.json').then(res => res.json()),
    fetch('assets/Data/Language_data/log_in.json').then(res => res.json()),
    fetch('assets/Data/Language_data/sign_up.json').then(res => res.json()),
    fetch('assets/Data/Language_data/forgot_password.json').then(res => res.json()),
    fetch('assets/Data/Language_data/help.json').then(res => res.json()),
    fetch('assets/Data/Language_data/settings.json').then(res => res.json())
])
    .then(
        ([notbodyJson, log_inJson, sign_upJson, forgot_passwordJson, settingsJson, helpJson]) => {
            notbodyData = notbodyJson;
            log_inData = log_inJson;
            sign_upData = sign_upJson;
            forgot_passwordData = forgot_passwordJson;
            settingsData = settingsJson;
            helpData = helpJson;
            changeLanguage("vi");
        }
    )
    .catch(console.error);

function changeLanguage(lang) {
    //Not Body
    const currentNotBodyData = notbodyData[lang];
    Object.keys(currentNotBodyData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentNotBodyData[key];
    });

    //Log In
    const currentLogInData = log_inData[lang];
    Object.keys(currentLogInData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentLogInData[key];
    });

    //Sign Up
    const currentSignUpData = sign_upData[lang];
    Object.keys(currentSignUpData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentSignUpData[key];
    });

    //Forgot Password
    const currentForgotPasswordData = forgot_passwordData[lang];
    Object.keys(currentForgotPasswordData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentForgotPasswordData[key];
    });

    //Settings
    const currentSettingsData = settingsData[lang];
    Object.keys(currentSettingsData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentSettingsData[key];
    });


    //Help
    const currentHelpData = helpData[lang];
    Object.keys(currentHelpData).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = currentHelpData[key];
    });
}
document.getElementById("vi").addEventListener("click", () => {
    changeLanguage("vi");
})
document.getElementById("en").addEventListener("click", () => {
    changeLanguage("en");
})