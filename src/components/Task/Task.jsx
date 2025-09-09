import css from "./Task.module.css";
import { Button, Card as AntdCard } from "antd";

export const Task = ({ task, onClick }) => {
  const { Meta } = AntdCard;

  // random title жана random image тандап алабыз
  const randomTitle =
    task.titles?.[Math.floor(Math.random() * task.titles.length)] || "error";

  const randomImage =
    task.images?.[Math.floor(Math.random() * task.images.length)] || "error";

  return (
    <div className={css.task} onClick={() => onClick(randomTitle)}>
      <div className={css.block}>
        <AntdCard
          hoverable
          style={{ width: 200, height: "auto" }}
          cover={<img alt={randomTitle} src={randomImage} />}
        >
          <Button
            type="primary"
            onClick={() => {
              console.log({
                id: task.id,
                title: randomTitle,
                image: randomImage,
              });
            }}
          >
            Buy now
          </Button>
          <Meta style={{ margin: "10px 0 0 0" }} title={randomTitle} />
        </AntdCard>
      </div>
    </div>
  );
};
