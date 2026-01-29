Feature: Products Management
  As a logged-in user
  I want to view and manage products
  So that I can add items to my cart

  Background:
    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the products page

  @smoke @products
  Scenario: View products page
    Then I should see the products page title
    And I should see multiple products displayed

  @products
  Scenario: Add product to cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1" item
