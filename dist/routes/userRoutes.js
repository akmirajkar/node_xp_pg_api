"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_js_1 = require("../controllers/userController.js");
const router = (0, express_1.Router)();
router.post("/", userController_js_1.createUser);
router.get("/", userController_js_1.getUsers);
router.get("/:id", userController_js_1.getUser);
router.put("/:id", userController_js_1.updateUser);
router.patch("/:id", userController_js_1.updateUser);
router.delete("/:id", userController_js_1.deleteUser);
exports.default = router;
//# sourceMappingURL=userRoutes.js.map