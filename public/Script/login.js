var app = angular.module('loginCtrl', []);
app.controller('loginCtrl', ($scope) =>{
    $scope.isLoginActive = true;
    $scope.userData = {
        username: '',
        password: ''
    };
});