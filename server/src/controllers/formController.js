const db = require("../db/database");

const getForm = (req, res) => {
  const { formId } = req.params;

  const row = db.prepare("SELECT * FROM forms WHERE form_id = ?").get(formId);

  if (!row) {
    return res.status(404).json({ error: "Form not found" });
  }

  res.json({
    formId: row.form_id,
    title: row.title,
    fields: JSON.parse(row.schema),
    validationSchema: JSON.parse(row.validation_schema),
  });
};

const submitForm = (req, res) => {
  const { formId } = req.params;
  const { data } = req.body;

  if (!data) {
    return res.status(400).json({ error: "Missing form data" });
  }

  const form = db.prepare("SELECT form_id FROM forms WHERE form_id = ?").get(formId);

  if (!form) {
    return res.status(404).json({ error: "Form not found" });
  }

  const result = db
    .prepare("INSERT INTO submissions (form_id, data) VALUES (?, ?)")
    .run(formId, JSON.stringify(data));

  res.status(201).json({
    success: true,
    submissionId: result.lastInsertRowid,
  });
};

module.exports = { getForm, submitForm };
