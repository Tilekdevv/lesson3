import data from "../../db/data.json";
import { Task } from "../Task/Task";
import css from "./TaskList.module.css";
import { Button } from "antd";

export const TaskList = () => {
  const { tasks } = data;
  const handleClick = (title) => title;

  // const randomNumber = Math.random();
  // console.log(randomNumber);

  // const randomIndex = Math.floor(Math.random() * 4);
  // console.log(randomIndex); // 0, 1, 2, ..., 9

  return (
    <div className={css.task}>
      <div className={css.header}>
        <img
          src="https://graphicsprings.com/wp-content/uploads/2023/07/image-58-1024x512.png"
          alt="img"
        />
        <nav>
          <a href="#">main</a>
          <a href="#">content</a>
          <a href="#">shop</a>
        </nav>
        <Button type="primary">Buy now</Button>
      </div>
      <h1>Phone modely</h1>
      <div className={css.block}>
        {tasks.map((task) => (
          <Task key={task.id} task={task} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
};
export default TaskList;
