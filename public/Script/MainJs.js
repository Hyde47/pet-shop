var app = angular.module('mainCtrl', ["ngRoute"]);
app.controller('mainCtrl', function($scope, $uibModal){





  // ================== Variables ======================= //
  $scope.firstName = "John";
  $scope.lastName = "Doe";
  $scope.activeMenuId = 0;

  $scope.dummyDataUser = {
    firstName: "John",
    lastName: "Doe",
    email: "johndoe@gmail.com",
    isAdmin: true,
    img: "user.jpg",
    idUser: 0
  }

  $scope.dummyMenuItems = [
    {id: 0, name: "Pets", icon: "fa-light fa-paw", link: "#/Pets" },
    {id: 1, name: "Products", icon: "fa-light fa-box", link: "#/Products" },
    {id: 2, name: "Cart", icon: "fa-light fa-cart-shopping", link: "#/Cart" },
    {id: 3, name: "History", icon: "fa-light fa-receipt", link: "#/Orders" },
    {id: 4, name: "Profile", icon: "fa-light fa-user", link: "#/Profile" }
  ];

  $scope.dummyPetList = [
    { id:0, name: "Luna", img: "item1.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false },
    { id:1, name: "Luna", img: "item2.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "1y", species: "dog", price: 20, isSelected: false },
    { id:2, name: "Luna", img: "item3.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "10y", species: "dog", price: 20, isSelected: false  },
    { id:3, name: "Luna", img: "item4.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false  },
    { id:4, name: "Mrca", img: "item5.jpg", breed: "Cat spec 1", sex:"Female", age: "10y", species: "Cat", price: 20, isSelected: false  },
    { id:5, name: "Astra", img: "item6.jpg", breed: "Cat spec 2", sex:"Female", age: "5y", species: "Cat", price: 20, isSelected: false  },
    { id:6, name: "Stella", img: "zekana.jpg", breed: "Cat spec 3", sex:"Female", age: "7m", species: "Cat", price: 20, isSelected: false  },
    { id:7, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog" , price: 20, isSelected: false },
    { id:8, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog" , price: 20, isSelected: false },
    { id:9, name: "Mrca", img: "zekana.jpg", breed: "Cat spec 1", sex:"Female", age: "10y", species: "Cat", price: 20, isSelected: false  },
    { id:10, name: "Astra", img: "zekana.jpg", breed: "Cat spec 2", sex:"Female", age: "5y", species: "Cat", price: 20, isSelected: false  },
    { id:11, name: "Stella", img: "zekana.jpg", breed: "Cat spec 3", sex:"Female", age: "7m", species: "Cat", price: 20, isSelected: false  },
    { id:12, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false  },
    { id:13, name: "Stella", img: "zekana.jpg", breed: "Cat spec 3", sex:"Female", age: "7m", species: "Cat", price: 20, isSelected: false  },
    { id:14, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false  },
    { id:15, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false  },
    { id:16, name: "Mrca", img: "zekana.jpg", breed: "Cat spec 1", sex:"Female", age: "10y", species: "Cat", price: 20, isSelected: false  },
    { id:17, name: "Astra", img: "zekana.jpg", breed: "Cat spec 2", sex:"Female", age: "5y", species: "Cat", price: 20, isSelected: false  },
    { id:18, name: "Stella", img: "zekana.jpg", breed: "Cat spec 3", sex:"Female", age: "7m", species: "Cat", price: 20, isSelected: false  },
    { id:19, name: "Luna", img: "zekana.jpg", breed: "Jack Russel Terrier", sex:"Female", age: "2y", species: "dog", price: 20, isSelected: false  }
  ]

  $scope.dummyProductList = [
    { name: "Product Name", img: "product.jpg", price: 20, description: "High quality dog food" },
    { name: "Product Name", img: "product.jpg", price: 15, description: "Premium cat food" },
    { name: "Product Name", img: "product.jpg", price: 10, description: "Durable dog toy" },
    { name: "Product Name", img: "product.jpg", price: 8, description: "Interactive cat toy" },
    { name: "Product Name", img: "product.jpg", price: 15, description: "Premium cat food" },
    { name: "Product Name", img: "product.jpg", price: 10, description: "Durable dog toy" },
    { name: "Product Name", img: "product.jpg", price: 8, description: "Interactive cat toy" },
  ];

  // ================== init ======================= //
  $scope.cart = []
  $scope.isCartActive = false;
  $scope.isFirstAdd = true
  $scope.cartTotal = 0;

  // ================== Handlers ======================= //

  $scope.addToCart = (product) => {
    if ($scope.isFirstAdd) {
      $scope.isCartActive = true;
      $scope.isFirstAdd = false;
    }
    let index = $scope.cart.findIndex(item => item.id === product.id);
    let productIndex = $scope.dummyPetList.findIndex(item => item.id === product.id);
    if (index === -1) {
      $scope.cart.push(product);
      $scope.dummyPetList[productIndex].isSelected = true;
      $scope.cartTotal += product.price;
      console.log("Product added to cart:", $scope.cart);
    }else{
      $scope.cart.splice(index, 1);
      $scope.dummyPetList[productIndex].isSelected = false;
      $scope.cartTotal -= product.price;
    }
  };

  $scope.toggleCart = () => {
    $scope.isCartActive = !$scope.isCartActive;
  }

  $scope.openFilter = () =>{
    var modalInstance = $uibModal.open({
      templateUrl: 'myModalContent.html',
      controller: 'ModalInstanceCtrl',
    })
    
  }



});


app.config(($locationProvider, $routeProvider) =>{

  $locationProvider.hashPrefix('');
  
  $routeProvider
    .when("/Pets", {
      templateUrl: "Pets.html",
      controller: "mainCtrl"
    })
    .when("/Products", {
      templateUrl: "Products.html",
      controller: "DogsCtrl"
    })
    .when("/Cart", {
      templateUrl: "Cart.html",
      controller: "CatsCtrl"
    })
    .when("/History", {
      templateUrl: "History.html",
      controller: "CatsCtrl"
    })
    .when("/Profile", {
      templateUrl: "Profile.html",
      controller: "CatsCtrl"
    })
    .otherwise({
      redirectTo: "/Pets"
    });
});