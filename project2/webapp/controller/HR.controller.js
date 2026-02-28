sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Select",
    "sap/ui/core/Item",
    "sap/m/VBox"
], function (
    Controller, MessageBox, MessageToast, JSONModel,
    Dialog, Button, Input, Select, Item, VBox
) {
    "use strict";

    return Controller.extend("com.varun.project2.project2.controller.HR", {

        onInit: function () {
            this.getView().setModel(new JSONModel({
                email: "",
                password: ""
            }), "login");
        },

        // ===============================
        // LOGIN
        // ===============================
        onSignIn: function () {
            var oLogin = this.getView().getModel("login").getData();
            var aUsers = JSON.parse(localStorage.getItem("users")) || [];

            var oUser = aUsers.find(u =>
                u.email === oLogin.email && u.password === oLogin.password
            );

            if (oUser) {
                MessageToast.show("Login Successful");
                var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                oRouter.navTo("EmployeeTable");
            } else {
                MessageBox.error("Invalid Email or Password");
            }
        },

        // ===============================
        // REGISTER POPUP
        // ===============================
        onRegister: function () {
            var that = this;

            if (!this.oRegisterDialog) {
                this.oRegisterDialog = new Dialog({
                    title: "Register",
                    content: new VBox({
                        items: [
                            new Input({ placeholder: "Name", id: "regName" }),
                            new Input({ placeholder: "Email", id: "regEmail", type: "Email" }),
                            new Select({
                                id: "regDept",
                                items: [
                                    new Item({ key: "TA", text: "Talent Acquisition" }),
                                    new Item({ key: "CB", text: "Compensation & Benefits" }),
                                    new Item({ key: "ER", text: "Employee Relations" }),
                                    new Item({ key: "LD", text: "Learning & Development" })
                                ]
                            }),
                            new Input({ placeholder: "Password", type: "Password", id: "regPass" }),
                            new Input({ placeholder: "Re-enter Password", type: "Password", id: "regRePass" })
                        ]
                    }),
                    beginButton: new Button({
                        text: "Submit",
                        type: "Emphasized",
                        press: function () {
                            that._onRegisterSubmit();
                        }
                    }),
                    endButton: new Button({
                        text: "Cancel",
                        press: function () {
                            that.oRegisterDialog.close();
                        }
                    })
                });

                this.getView().addDependent(this.oRegisterDialog);
            }

            this.oRegisterDialog.open();
        },

        // ===============================
        // REGISTER SUBMIT WITH PASSWORD FORMAT
        // ===============================
        _onRegisterSubmit: function () {
            var sName = sap.ui.getCore().byId("regName").getValue();
            var sEmail = sap.ui.getCore().byId("regEmail").getValue();
            var sDept = sap.ui.getCore().byId("regDept").getSelectedItem().getText();
            var sPass = sap.ui.getCore().byId("regPass").getValue();
            var sRePass = sap.ui.getCore().byId("regRePass").getValue();

            // Password rule regex
            var oPasswordRegex =
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

            if (!sName || !sEmail || !sPass || !sRePass) {
                MessageBox.warning("All fields are required");
                return;
            }

            if (!oPasswordRegex.test(sPass)) {
                MessageBox.error(
                    "Password must contain:\n" +
                    "- One uppercase letter\n" +
                    "- One lowercase letter\n" +
                    "- One number\n" +
                    "- One special character (@$!%*?&)\n" +
                    "- Minimum 8 characters\n\n" +
                    "Example: Varun@123"
                );
                return;
            }

            if (sPass !== sRePass) {
                MessageBox.error("Passwords do not match");
                return;
            }

            var aUsers = JSON.parse(localStorage.getItem("users")) || [];

            if (aUsers.some(u => u.email === sEmail)) {
                MessageBox.error("User already registered");
                return;
            }

            aUsers.push({
                name: sName,
                email: sEmail,
                department: sDept,
                password: sPass
            });

            localStorage.setItem("users", JSON.stringify(aUsers));

            MessageToast.show("Registered Successfully");
            this.oRegisterDialog.close();
        },

        // ===============================
        // FORGET PASSWORD
        // ===============================
        onForgetPassword: function () {
            MessageBox.information("Please contact HR Admin.");
        }
    });
});