const db = require("./database");

const formSchema = {
  formId: "user-registration",
  title: "User Registration",
  fields: [
    {
      type: "text",
      name: "firstName",
      label: "First Name",
      placeholder: "Enter first name",
    },
    {
      type: "text",
      name: "lastName",
      label: "Last Name",
      placeholder: "Enter last name",
    },
    {
      type: "email",
      name: "email",
      label: "Email Address",
      placeholder: "you@example.com",
    },
    {
      type: "password",
      name: "password",
      label: "Password",
      placeholder: "Enter password",
    },
    {
      type: "number",
      name: "age",
      label: "Age",
      placeholder: "Enter your age",
    },
    {
      type: "select",
      name: "country",
      label: "Country",
      placeholder: "Select a country",
      options: [
        { label: "India", value: "IN" },
        { label: "United States", value: "US" },
        { label: "United Kingdom", value: "UK" },
        { label: "Canada", value: "CA" },
      ],
    },
    {
      type: "radio",
      name: "gender",
      label: "Gender",
      options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
        { label: "Other", value: "other" },
      ],
    },
    {
      type: "group",
      name: "address",
      label: "Address Information",
      fields: [
        {
          type: "text",
          name: "street",
          label: "Street Address",
          placeholder: "Enter street address",
        },
        {
          type: "group",
          name: "location",
          label: "Location Details",
          fields: [
            { type: "text", name: "city", label: "City", placeholder: "Enter city" },
            { type: "text", name: "state", label: "State", placeholder: "Enter state" },
            {
              type: "text",
              name: "zipCode",
              label: "ZIP Code",
              placeholder: "Enter ZIP code",
            },
          ],
        },
      ],
    },
    {
      type: "textarea",
      name: "bio",
      label: "Bio",
      placeholder: "Tell us about yourself",
    },
    { type: "date", name: "dob", label: "Date of Birth" },
    { type: "checkbox", name: "terms", label: "I agree to the terms and conditions" },
  ],
};

const validationSchema = {
  firstName: {
    required: { value: true, message: "First name is required" },
    minLength: { value: 2, message: "First name must be at least 2 characters" },
  },
  lastName: {
    required: { value: true, message: "Last name is required" },
  },
  email: {
    required: { value: true, message: "Email is required" },
    pattern: {
      value: "^[\\w.-]+@[\\w.-]+\\.\\w{2,}$",
      message: "Please enter a valid email address",
    },
  },
  password: {
    required: { value: true, message: "Password is required" },
    minLength: { value: 8, message: "Password must be at least 8 characters" },
    maxLength: { value: 32, message: "Password must not exceed 32 characters" },
  },
  age: {
    required: { value: true, message: "Age is required" },
    min: { value: 1, message: "Age must be at least 1" },
    max: { value: 120, message: "Age must not exceed 120" },
  },
  country: {
    required: { value: true, message: "Please select a country" },
  },
  gender: {
    required: { value: true, message: "Please select a gender" },
  },
  "address.street": {
    required: { value: true, message: "Street address is required" },
  },
  "address.location.city": {
    required: { value: true, message: "City is required" },
  },
  "address.location.state": {
    required: { value: true, message: "State is required" },
  },
  "address.location.zipCode": {
    required: { value: true, message: "ZIP code is required" },
    pattern: { value: "^\\d{5,6}$", message: "Please enter a valid ZIP code" },
  },
  terms: {
    required: { value: true, message: "You must agree to the terms and conditions" },
  },
};

const insert = db.prepare(`
  INSERT OR REPLACE INTO forms (form_id, title, schema, validation_schema)
  VALUES (?, ?, ?, ?)
`);

insert.run(
  formSchema.formId,
  formSchema.title,
  JSON.stringify(formSchema.fields),
  JSON.stringify(validationSchema)
);

console.log("Seeded form: user-registration");
