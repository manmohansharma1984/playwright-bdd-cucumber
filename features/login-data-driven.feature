Feature: Data-Driven Login Testing
  As a test engineer
  I want to test login with multiple user combinations
  So that I can verify different login scenarios efficiently

  Background:
    Given I am on the SauceDemo login page

  @login @data-driven
  Scenario Outline: Login with different user credentials
    When I login with username "<username>" and password "<password>"
    Then I should see "<expected_result>"

    Examples:
      | username          | password      | expected_result                    |
      | standard_user     | secret_sauce  | products page                     |
      | invalid_user      | wrong_password| error message                     |
      | locked_out_user   | secret_sauce  | locked out error message          |
      | problem_user      | secret_sauce  | products page                     |
      | performance_glitch_user | secret_sauce | products page                |
