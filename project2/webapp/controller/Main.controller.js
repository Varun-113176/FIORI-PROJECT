sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("com.varun.project2.project2.controller.Main", {

        onInit: function () {
            // No initialization needed for selection page
        },

        // ===============================
        // NAVIGATE TO HR LOGIN
        // ===============================
        onHRLogin: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("HRLogin");
        },

        // ===============================
        // NAVIGATE TO ADMIN LOGIN
        // ===============================
        onAdminLogin: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("AdminLogin");
        }

    });
});