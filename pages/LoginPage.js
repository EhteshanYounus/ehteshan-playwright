class LoginPage {
  constructor(page) {
    this.page = page;
    this.userField = page.locator('#user-name');
    this.passField = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.errorBanner = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async doLogin(user, pass) {
    await this.userField.fill(user);
    await this.passField.fill(pass);
    await this.loginBtn.click();
  }
}

module.exports = { LoginPage };