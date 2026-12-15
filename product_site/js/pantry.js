//Function 1: calculating function for the servings
function calculateServing(amount, originalServing, servings){
    return (amount/originalServing)*servings;
}

//function 2: function for the recipe recommendations
function recipeRecommendation(hasbread, hascheese, hasflour, hastomatoe){
    var message ="";
    if(hasbread) {
        if(hascheese)
            {message = "You can make a Grilled Cheese";}
        else
            {message = "Need cheese for a Grilled Cheese";}
    }else if (hasflour) {
        if(hascheese && hastomatoe)
            {message = "You can make a pizza";}
        else
            {message = "missing an ingredient";}
    }else
        {message = "No recipe available for you";}
    return message;
}

//function 3: function to show the recipes
function showRecipes(){
    var recipes=["Grilled cheese", "Margherita pizza"];
    var recipeList= document.getElementById("recipes");
    if(recipeList) {
        for(var i = 0; i < recipes.length; i++) {
            var item = document.createElement("li");
            item.textContent=recipes[i];
            item.className= "recipe";
            recipeList.appendChild(item);
        }
    }
}

//Uses the first function to calculate the recipes
var updateButton = document.getElementById("servingsButton");
function updateRecipe(){

    var originalServings = 2;
    // gets the serving number from the user
    var servings = Number(document.getElementById("servings").value);

    var message = document.getElementById("servingsInfo");

    // new amount. checks if the new number is positive
    if(servings >0 && Number.isInteger(servings)){
        var newflour = calculateServing(2,originalServings, servings);
        var newWater = calculateServing(0.75,originalServings, servings);
        var newCheese = calculateServing(8,originalServings, servings);

        var ingredients = document.getElementsByClassName("ingredients");
        ingredients[0].textContent = "Flour: " + newflour + " cups";
        ingredients[1].textContent = "Water: " + newWater + " cups";
        ingredients[2].textContent = "Cheese: " + newCheese + " oz";

        message.textContent = "this makes " + servings + " serving";
        message.style.color = "green";

        document.getElementById("result").textContent = "Enjoy your pizza!";
    }else{
        message.textContent = "Please put a real number";
        message.style.color = "red";
    }
}
// if the button is on the page then its going tor run the function
if(updateButton){
    updateButton.addEventListener("click", updateRecipe);
}

// displays the available recipes you can make
if(document.getElementById("recipes")) {
    showRecipes();
}

// New form for find recipes on home page
var recipeForm = document.getElementById("recipeForm");
var servingForm = document.getElementById("homeServings");
var recommendationForm = document.getElementById("recs");
if (recipeForm) {
    //focus
    servingForm.addEventListener("focus", function (){
        recommendationForm.textContent = "Enter amount of servings";
        recommendationForm.style.color = "black";
    });
    //blur
    servingForm.addEventListener("blur", function (){
        var serv = Number(servingForm.value);
        if(serv <= 0 ||!Number.isInteger(serv)){
            recommendationForm.textContent = "Please enter a real number";
            recommendationForm.style.color = "red";
        }
        else{recommendationForm.textContent = "";}
    });
    //submit
    recipeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var serv = Number(servingForm.value);
        if(serv <= 0 || !Number.isInteger(serv)){
            recommendationForm.textContent = "Please enter a real number";
            recommendationForm.style.color = "red";
        }
        else{
            var hasbread = document.getElementById("bread").checked;
            var hascheese = document.getElementById("cheese").checked;
            var hasflour = document.getElementById("flour").checked;
            var hastomatoe = document.getElementById("tomatoes").checked;

            var message = recipeRecommendation(hasbread, hascheese, hasflour, hastomatoe);
            recommendationForm.textContent = message+ "- Servings " + serv;
            recommendationForm.style.color = "black";
        }
    });
}

//Node
var cards = document.querySelectorAll(".recipe");
if (cards.length > 0) {
    for(var j = 0; j < cards.length; j++) {
        cards[j].style.color = "red";
        cards[j].style.fontWeight = "bold";
    }
}

//while loop
var cookingTips = ["Wash Hands", "Prepare ingredients"];
var c = 0;
var tipList = document.getElementById("tips");
if(tipList) {
    while(c < cookingTips.length) {
        var tip = document.createElement("li");
        tip.textContent = cookingTips[c];
        tipList.appendChild(tip);
        c++;
    }
}
// recipe object
function Recipe(name,ingredients, amount, prep, cookTime, servings){
    this.name=name;
    this.ingredients=ingredients;
    this.amount=amount;
    this.prep=prep;
    this.cookTime=cookTime;
    this.servings=servings;

    this.totalTime = function(){return this.prep + this.cookTime;};

    this.calculateAmount= function(servings){return calculateServing(this.amount, this.servings,servings);}

    this.servingInfo = function(){return this.name + " makes " + this.servings + " servings";}
}
//objects for pizza and grilled cheese
var pizza = new Recipe("Pizza", "flour", 2,20,15,2);
var grilledCheese = new Recipe("Grilled Cheese","bread",4,5,10,1);

if(document.getElementById("pizzaName")){
    document.getElementById("pizzaName").textContent=pizza.name;
    document.getElementById("pizzaIngredients").textContent=pizza.ingredients;
    document.getElementById("pizzaTime").textContent=pizza.totalTime()+" minutes";
    document.getElementById("pizzaAmount").textContent=pizza.calculateAmount(4) +" cups";

    document.getElementById("grilledName").textContent=grilledCheese.name;
    document.getElementById("grilledIngredients").textContent=grilledCheese.ingredients;
    document.getElementById("grilledTime").textContent=grilledCheese.totalTime()+" minutes";
    document.getElementById("grilledAmount").textContent=grilledCheese.calculateAmount(4) + " slices";
}