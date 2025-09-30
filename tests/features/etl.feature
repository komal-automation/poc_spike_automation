Feature: Raw-to-Stage

Background:
  Given the ETL job has run

Scenario: Take event from S3 and write to Stage + Key_values tables
  When I fetch the event from S3
  Then the event should be inserted into the stage_table
  And the extension should be inserted into the Key_values_table