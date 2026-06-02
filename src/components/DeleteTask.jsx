export const DeleteTask = ({taskId, task, setTask}) => {

    const handleDelete = (index) => {
        setTask(task.filter((_, i) => i !== index ))
    };


    return (
        <div>
            <button onClick={()=> handleDelete(taskId) }>Delete</button>
        </div>
    )
}