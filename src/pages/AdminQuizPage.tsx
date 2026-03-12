import React from "react";

const AdminQuizPage: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Quiz Management</h1>
      <p className="mt-4">
        As an administrator, you can create, edit, and delete quizzes here. Use the
        controls below to manage available quizzes across the system.
      </p>
      {/* TODO: implement quiz list / management UI */}
    </div>
  );
};

export default AdminQuizPage;
