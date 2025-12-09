import { memo } from 'react'

const TodoInfo = props => {
  const { total, done, onDeleteAllButtonClick } = props

  const hasTasks = total > 0

  return (
    <div className="todo__info">
      <div className="todo__total-tasks">
        Completed: {done} / Total: {total}
      </div>
      {hasTasks && (
        <button className="todo__delete-all-button" type="button" onClick={onDeleteAllButtonClick}>
          Delete All
        </button>
      )}
    </div>
  )
}

export default memo(TodoInfo)
