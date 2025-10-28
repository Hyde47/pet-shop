var app = angular.module('PetShopApp', ["ngRoute", "ui.bootstrap"]);

app.controller('MainCtrl', function($scope) {
   
});


app.config(function($locationProvider, $routeProvider){

  $locationProvider.hashPrefix('');
  
  $routeProvider
    .when("/pets", {
      templateUrl: "templates/views/pets.html",
      controller: "MainCtrl"
    })
    .when("/Products", {
      templateUrl: "templates/views/products.html",
      controller: "DogsCtrl"
    })
    .when("/Cart", {
      templateUrl: "templates/views/cart.html",
      controller: "CatsCtrl"
    })
    .when("/History", {
      templateUrl: "templates/views/history.html",
      controller: "CatsCtrl"
    })
    .when("/Profile", {
      templateUrl: "templates/views/profile.html",
      controller: "CatsCtrl"
    })
    .otherwise({
      redirectTo: "templates/views/pets"
    });
});