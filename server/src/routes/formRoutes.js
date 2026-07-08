const { Router } = require("express");
const { getForm, submitForm } = require("../controllers/formController");

const router = Router();

router.get("/forms/:formId", getForm);
router.post("/forms/:formId/submissions", submitForm);

module.exports = router;
