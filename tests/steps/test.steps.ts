import { Given, When, Then } from "@cucumber/cucumber";

Given('a dummy step', function (){
          console.log("Given him");
          
});

When('another dummy step', function(){
          console.log("When step executed");
          
})
Then('a final dummy', function(){
          console.log("last dummy indeed !");
          
})

