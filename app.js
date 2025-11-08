var User = /** @class */ (function () {
    function User() {
        var _this = this;
        this.name = 'julio';
        this.age = 23;
        this.showName = function () {
            console.log(_this.name);
        };
    }
    return User;
}());
var user = new User();
user.showName();
