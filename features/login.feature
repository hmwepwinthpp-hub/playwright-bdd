Feature: User Login
    Scenario: Successful Login with Valid Credentails
        Given the user on the login page
        When the user enter a valid email and password
        Then the user should see their email and password in the URL
