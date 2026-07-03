import { useEffect, useState } from 'react'
import styles from './App.module.scss'

const App = () => {
	const [tasks, setTasks] = useState(() => {
		const saved = localStorage.getItem('tasks')
		return saved ? JSON.parse(saved) : []
	})
	const [input, setInput] = useState('')
	const [filter, setFilter] = useState('all')

	const filteredTasks = tasks.filter(task => {
		if (filter === 'active') return !task.completed
		if (filter === 'completed') return task.completed
		return true
	})

	useEffect(() => {
		localStorage.setItem('tasks', JSON.stringify(tasks))
	}, [tasks])

	const addTask = () => {
		if (input.trim() === '') return

		const newTask = {
			id: Date.now(),
			text: input,
			completed: false
		}

		setTasks([...tasks, newTask])
		setInput('')
	}

	const deleteTask = id => {
		setTasks(tasks.filter(task => task.id !== id))
	}

	const toggleTask = id => {
		setTasks(
			tasks.map(task =>
				task.id === id ? { ...task, completed: !task.completed } : task
			)
		)
	}

	return (
		<div className={styles.todoContainer}>
			<h1 className={styles.title}>ToDo List</h1>

			<div className={styles.inputGroup}>
				<input
					type='text'
					className={styles.todoInput}
					value={input}
					onChange={event => setInput(event.target.value)}
					placeholder='Новая задача'
				/>
				<button
					className={styles.addBtn}
					onClick={addTask}
				>
					Добавить
				</button>
			</div>
			<div className={styles.filterGroup}>
				<button onClick={() => setFilter('all')}>Все</button>
				<button onClick={() => setFilter('active')}>Активные</button>
				<button onClick={() => setFilter('completed')}>Завершеные</button>
			</div>

			<ul className={styles.taskList}>
				{filteredTasks.map(task => (
					<li
						key={task.id}
						className={styles.taskItem}
					>
						<input
							type='checkbox'
							checked={task.completed}
							onChange={() => toggleTask(task.id)}
						/>
						<span className={styles.taskText}>{task.text}</span>
						<button
							className={styles.deleteBtn}
							onClick={() => deleteTask(task.id)}
						>
							Удалить
						</button>
					</li>
				))}
			</ul>
		</div>
	)
}

export default App
