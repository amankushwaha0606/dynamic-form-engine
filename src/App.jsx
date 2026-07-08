import { useEffect, useState } from "react";
import DynamicForm from "./components/form/DynamicForm";

const FORM_ID = "user-registration";

function App() {
  const [schema, setSchema] = useState(null);
  const [validationSchema, setValidationSchema] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/forms/${FORM_ID}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load form");
        return res.json();
      })
      .then((data) => {
        setSchema({ formId: data.formId, title: data.title, fields: data.fields });
        setValidationSchema(data.validationSchema);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading form...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          {schema.title}
        </h1>
        <DynamicForm
          schema={schema}
          validationSchema={validationSchema}
        />
      </div>
    </div>
  );
}

export default App;
