Feature: User Login
  As a user
  I want to login to SauceDemo
  So that I can access the products page

  Background:
    Given I am on the SauceDemo login page

  @smoke @login
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page
    And I should see the products page title

  @login @negative
  Scenario: Failed login with invalid credentials
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see an error message
    And the error message should contain "Username and password do not match"

  @login @negative
  Scenario: Failed login with locked out user
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message
    And the error message should contain "locked out"
