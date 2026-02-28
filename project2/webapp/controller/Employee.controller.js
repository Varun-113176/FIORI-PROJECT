sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.varun.project2.project2.controller.Employee", {

        onInit: function () {
            // Load users from localStorage
            var aUsers = JSON.parse(localStorage.getItem("users")) || [];

            var oModel = new JSONModel(aUsers);
            this.getView().setModel(oModel);
        },

        // Logout
        onLogout: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("Login");
        }
    });
});