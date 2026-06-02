export const UpdateTask = ({ taskId, handleEdit }) => {
  return (
    <button
      type="button"
      onClick={() => handleEdit(taskId)}
    >
      Edit
    </button>
  );
};