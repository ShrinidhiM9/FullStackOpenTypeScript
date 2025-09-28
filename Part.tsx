import { CoursePart } from "./types";

interface PartProps {
  part: CoursePart;
}

const Part = ({ part }: PartProps) => {
  switch (part.kind) {
    case "basic":
      return (
        <p>
          <b>{part.name} {part.exerciseCount}</b>
          <br />
          <i>{part.description}</i>
        </p>
      );
    case "group":
      return (
        <p>
          <b>{part.name} {part.exerciseCount}</b>
          <br />
          project exercises: {part.groupProjectCount}
        </p>
      );
    case "background":
      return (
        <p>
          <b>{part.name} {part.exerciseCount}</b>
          <br />
          <i>{part.description}</i>
          <br />
          background material: <a href={part.backgroundMaterial}>{part.backgroundMaterial}</a>
        </p>
      );
    case "special":
      return (
        <p>
          <b>{part.name} {part.exerciseCount}</b>
          <br />
          <i>{part.description}</i>
          <br />
          required skills: {part.requirements.join(", ")}
        </p>
      );
    default:
      // exhaustive type checking
      const _exhaustive: never = part;
      return _exhaustive;
  }
};

export default Part;
